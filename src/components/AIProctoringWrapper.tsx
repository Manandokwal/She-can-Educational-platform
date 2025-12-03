import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Camera, 
  Monitor, 
  AlertTriangle, 
  Shield, 
  Eye,
  CheckCircle2,
  X
} from 'lucide-react';

interface ProctoringViolation {
  type: 'face-not-detected' | 'multiple-faces' | 'tab-switch' | 'window-blur' | 'copy-paste';
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
}

interface AIProctoringWrapperProps {
  enabled: boolean;
  strictMode?: boolean;
  allowedViolations?: number;
  onViolationLimitReached?: () => void;
  children: React.ReactNode;
}

export function AIProctoringWrapper({
  enabled,
  strictMode = false,
  allowedViolations = 3,
  onViolationLimitReached,
  children,
}: AIProctoringWrapperProps) {
  const [isProctoringActive, setIsProctoringActive] = useState(false);
  const [cameraPermission, setCameraPermission] = useState<'granted' | 'denied' | 'pending'>('pending');
  const [violations, setViolations] = useState<ProctoringViolation[]>([]);
  const [showSetup, setShowSetup] = useState(true);
  const [faceDetected, setFaceDetected] = useState(false);
  const [tabSwitches, setTabSwitches] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!enabled) {
      setIsProctoringActive(true);
      setShowSetup(false);
      return;
    }

    // Monitor tab visibility
    const handleVisibilityChange = () => {
      if (document.hidden && isProctoringActive) {
        addViolation('tab-switch', 'medium');
        setTabSwitches(prev => prev + 1);
      }
    };

    // Monitor window focus
    const handleWindowBlur = () => {
      if (isProctoringActive) {
        addViolation('window-blur', 'low');
      }
    };

    // Prevent copy-paste
    const handleCopy = (e: ClipboardEvent) => {
      if (isProctoringActive && strictMode) {
        e.preventDefault();
        addViolation('copy-paste', 'medium');
      }
    };

    const handlePaste = (e: ClipboardEvent) => {
      if (isProctoringActive && strictMode) {
        e.preventDefault();
        addViolation('copy-paste', 'medium');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('copy', handleCopy);
    document.addEventListener('paste', handlePaste);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('paste', handlePaste);
    };
  }, [enabled, isProctoringActive, strictMode]);

  const addViolation = (type: ProctoringViolation['type'], severity: ProctoringViolation['severity']) => {
    const newViolation: ProctoringViolation = {
      type,
      timestamp: new Date(),
      severity,
    };

    setViolations(prev => {
      const updated = [...prev, newViolation];
      if (updated.length > allowedViolations) {
        onViolationLimitReached?.();
      }
      return updated;
    });
  };

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setCameraPermission('granted');
      setFaceDetected(true); // Simulated - in real app would use face detection AI
      
      // Simulate periodic face detection
      const interval = setInterval(() => {
        const detected = Math.random() > 0.1; // 90% chance of face detected
        setFaceDetected(detected);
        
        if (!detected && isProctoringActive) {
          addViolation('face-not-detected', 'high');
        }
      }, 5000);

      return () => {
        clearInterval(interval);
        stream.getTracks().forEach(track => track.stop());
      };
    } catch (error) {
      setCameraPermission('denied');
    }
  };

  const startProctoring = () => {
    setIsProctoringActive(true);
    setShowSetup(false);
  };

  const getViolationText = (type: ProctoringViolation['type']) => {
    switch (type) {
      case 'face-not-detected':
        return 'Face not detected';
      case 'multiple-faces':
        return 'Multiple faces detected';
      case 'tab-switch':
        return 'Tab switched';
      case 'window-blur':
        return 'Window lost focus';
      case 'copy-paste':
        return 'Copy/paste attempted';
    }
  };

  const getSeverityColor = (severity: ProctoringViolation['severity']) => {
    switch (severity) {
      case 'low':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'medium':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
    }
  };

  if (!enabled) {
    return <>{children}</>;
  }

  if (showSetup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl p-8 max-w-2xl w-full"
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="mb-2">AI Proctoring Setup</h2>
            <p className="text-muted-foreground">
              This level uses AI proctoring to ensure fair play
            </p>
          </div>

          {/* Camera Preview */}
          <div className="bg-gray-900 rounded-xl overflow-hidden mb-6 aspect-video relative">
            <video
              ref={videoRef}
              autoPlay
              muted
              className="w-full h-full object-cover"
            />
            {cameraPermission === 'pending' && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-800/50">
                <Camera className="w-12 h-12 text-white/50" />
              </div>
            )}
            {cameraPermission === 'granted' && faceDetected && (
              <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4" />
                Face Detected
              </div>
            )}
          </div>

          {/* Requirements */}
          <div className="space-y-4 mb-6">
            <h4 className="text-sm">Proctoring Requirements:</h4>
            
            <div className={`flex items-start gap-3 p-4 rounded-lg border ${
              cameraPermission === 'granted' 
                ? 'bg-green-50 border-green-200' 
                : 'bg-gray-50 border-gray-200'
            }`}>
              <Camera className={`w-5 h-5 mt-0.5 ${
                cameraPermission === 'granted' ? 'text-green-600' : 'text-gray-400'
              }`} />
              <div className="flex-1">
                <p className="text-sm mb-1">Camera Access</p>
                <p className="text-xs text-muted-foreground">
                  Required for face detection and identity verification
                </p>
              </div>
              {cameraPermission === 'granted' && (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              )}
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg border bg-gray-50 border-gray-200">
              <Monitor className="w-5 h-5 mt-0.5 text-gray-400" />
              <div className="flex-1">
                <p className="text-sm mb-1">Full Screen Monitoring</p>
                <p className="text-xs text-muted-foreground">
                  Tab switches and window changes will be recorded
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg border bg-gray-50 border-gray-200">
              <Eye className="w-5 h-5 mt-0.5 text-gray-400" />
              <div className="flex-1">
                <p className="text-sm mb-1">Behavioral Monitoring</p>
                <p className="text-xs text-muted-foreground">
                  AI will monitor for suspicious behavior patterns
                </p>
              </div>
            </div>
          </div>

          {/* Warnings */}
          <Alert className="mb-6 border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-900">
              <strong>Warning:</strong> You are allowed {allowedViolations} violations. 
              Exceeding this limit will result in automatic submission.
              {strictMode && ' Copy-paste is disabled in strict mode.'}
            </AlertDescription>
          </Alert>

          {/* Actions */}
          <div className="flex gap-3">
            {cameraPermission === 'pending' && (
              <Button onClick={requestCameraPermission} className="flex-1" size="lg">
                <Camera className="w-4 h-4 mr-2" />
                Enable Camera
              </Button>
            )}
            {cameraPermission === 'granted' && (
              <Button 
                onClick={startProctoring} 
                className="flex-1"
                size="lg"
              >
                Start Proctored Session
              </Button>
            )}
            {cameraPermission === 'denied' && (
              <div className="flex-1 text-center">
                <p className="text-sm text-red-600 mb-2">Camera access denied</p>
                <Button onClick={requestCameraPermission} variant="outline" size="lg">
                  Try Again
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Proctoring Status Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-blue-600 text-white px-4 py-2">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Shield className="w-4 h-4" />
            <span className="text-sm">AI Proctoring Active</span>
            {faceDetected ? (
              <Badge className="bg-green-600 border-0 text-white">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            ) : (
              <Badge className="bg-red-600 border-0 text-white">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Not Verified
              </Badge>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-sm">
              Violations: {violations.length} / {allowedViolations}
            </div>
            {tabSwitches > 0 && (
              <div className="text-sm text-yellow-300">
                Tab switches: {tabSwitches}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Camera Preview (Small) */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="w-32 h-24 bg-gray-900 rounded-lg overflow-hidden border-2 border-white shadow-lg">
          <video
            ref={videoRef}
            autoPlay
            muted
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Violation Alerts */}
      <AnimatePresence>
        {violations.slice(-3).map((violation, index) => (
          <motion.div
            key={`${violation.timestamp.getTime()}-${index}`}
            initial={{ opacity: 0, y: -20, x: 100 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed top-16 right-4 z-50"
            style={{ top: `${4 + index * 5}rem` }}
          >
            <Alert className={`${getSeverityColor(violation.severity)} border`}>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Violation:</strong> {getViolationText(violation.type)}
              </AlertDescription>
            </Alert>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Content with top padding for status bar */}
      <div className="pt-12">
        {children}
      </div>
    </div>
  );
}
