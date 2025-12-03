import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Upload, File, Image, Video, Code, CheckCircle2, X, ExternalLink } from 'lucide-react';

interface SubmissionTask {
  id: string;
  title: string;
  description: string;
  type: 'file' | 'code' | 'link' | 'image' | 'video';
  acceptedFormats?: string[];
  maxFileSize?: number; // in MB
  points: number;
  requirements?: string[];
}

interface SubmissionLevelProps {
  levelData: {
    title: string;
    description: string;
    tasks: SubmissionTask[];
  };
  onComplete: (submissions: Record<string, any>) => void;
  onExit: () => void;
}

export function SubmissionLevel({ levelData, onComplete, onExit }: SubmissionLevelProps) {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [submissions, setSubmissions] = useState<Record<string, any>>({});
  const [showSubmitted, setShowSubmitted] = useState(false);

  const currentTask = levelData.tasks[currentTaskIndex];
  const currentSubmission = submissions[currentTask.id];

  const handleFileUpload = (file: File) => {
    // Simulate file upload
    setSubmissions({
      ...submissions,
      [currentTask.id]: {
        type: 'file',
        fileName: file.name,
        fileSize: file.size,
        uploadedAt: new Date().toISOString(),
      },
    });
  };

  const handleLinkSubmit = (link: string, description?: string) => {
    setSubmissions({
      ...submissions,
      [currentTask.id]: {
        type: 'link',
        url: link,
        description,
        submittedAt: new Date().toISOString(),
      },
    });
  };

  const removeSubmission = () => {
    const newSubmissions = { ...submissions };
    delete newSubmissions[currentTask.id];
    setSubmissions(newSubmissions);
  };

  const handleNext = () => {
    if (currentTaskIndex < levelData.tasks.length - 1) {
      setCurrentTaskIndex(currentTaskIndex + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentTaskIndex > 0) {
      setCurrentTaskIndex(currentTaskIndex - 1);
    }
  };

  const handleSubmit = () => {
    setShowSubmitted(true);
    setTimeout(() => {
      onComplete(submissions);
    }, 2000);
  };

  const getIconForType = () => {
    switch (currentTask.type) {
      case 'image':
        return <Image className="w-6 h-6" />;
      case 'video':
        return <Video className="w-6 h-6" />;
      case 'code':
        return <Code className="w-6 h-6" />;
      case 'link':
        return <ExternalLink className="w-6 h-6" />;
      default:
        return <File className="w-6 h-6" />;
    }
  };

  const renderSubmissionInput = () => {
    if (currentSubmission) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-50 border-2 border-green-600 rounded-xl p-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium">Submitted</p>
                <p className="text-sm text-muted-foreground">
                  {currentSubmission.type === 'file' 
                    ? currentSubmission.fileName 
                    : currentSubmission.url}
                </p>
              </div>
            </div>
            <button
              onClick={removeSubmission}
              className="text-red-600 hover:text-red-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {currentSubmission.description && (
            <p className="text-sm text-muted-foreground">{currentSubmission.description}</p>
          )}
        </motion.div>
      );
    }

    switch (currentTask.type) {
      case 'link':
      case 'code':
        return (
          <LinkSubmissionForm
            task={currentTask}
            onSubmit={handleLinkSubmit}
          />
        );

      default:
        return (
          <FileUploadZone
            task={currentTask}
            onFileUpload={handleFileUpload}
          />
        );
    }
  };

  if (showSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="mb-2">Submitted Successfully! ✓</h2>
          <p className="text-muted-foreground mb-6">
            Your submissions have been received and will be reviewed by our team.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>Note:</strong> Submissions are typically reviewed within 2-3 business days. You'll receive a notification once evaluated.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3>{levelData.title}</h3>
            <p className="text-sm text-muted-foreground">
              Task {currentTaskIndex + 1} of {levelData.tasks.length}
            </p>
          </div>
          <Badge variant="outline">{currentTask.points} pts</Badge>
        </div>
        <div className="flex gap-1">
          {levelData.tasks.map((task, index) => (
            <div
              key={task.id}
              className={`flex-1 h-1 rounded-full ${
                index <= currentTaskIndex ? 'bg-orange-600' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Task */}
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
              {getIconForType()}
            </div>
            <div className="flex-1">
              <h4 className="mb-2">{currentTask.title}</h4>
              <p className="text-sm text-muted-foreground mb-4">
                {currentTask.description}
              </p>
              
              {currentTask.requirements && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm mb-2">Requirements:</p>
                  <ul className="text-sm text-blue-900 space-y-1">
                    {currentTask.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-blue-600">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {currentTask.acceptedFormats && (
                  <Badge variant="outline" className="text-xs">
                    Formats: {currentTask.acceptedFormats.join(', ')}
                  </Badge>
                )}
                {currentTask.maxFileSize && (
                  <Badge variant="outline" className="text-xs">
                    Max: {currentTask.maxFileSize}MB
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {renderSubmissionInput()}
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          {currentTaskIndex > 0 && (
            <Button onClick={handlePrevious} variant="outline" className="flex-1">
              Previous
            </Button>
          )}
          <Button 
            onClick={handleNext} 
            disabled={!currentSubmission}
            className="flex-1"
          >
            {currentTaskIndex === levelData.tasks.length - 1 ? 'Submit All' : 'Next Task'}
          </Button>
        </div>
      </div>

      {/* Exit Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        <Button onClick={onExit} variant="outline" className="w-full">
          Save & Exit
        </Button>
      </div>
    </div>
  );
}

// Helper Components
function FileUploadZone({ task, onFileUpload }: { task: SubmissionTask; onFileUpload: (file: File) => void }) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
        dragActive
          ? 'border-orange-600 bg-orange-50'
          : 'border-gray-300 hover:border-orange-600 hover:bg-orange-50/50'
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <Upload className="w-12 h-12 text-orange-600 mx-auto mb-4" />
      <p className="mb-2">Drag and drop your file here</p>
      <p className="text-sm text-muted-foreground mb-4">or</p>
      <label htmlFor="file-upload">
        <Button type="button" onClick={() => document.getElementById('file-upload')?.click()}>
          Browse Files
        </Button>
      </label>
      <input
        id="file-upload"
        type="file"
        className="hidden"
        onChange={handleChange}
        accept={task.acceptedFormats?.map(f => `.${f}`).join(',')}
      />
    </div>
  );
}

function LinkSubmissionForm({ task, onSubmit }: { task: SubmissionTask; onSubmit: (link: string, description?: string) => void }) {
  const [link, setLink] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (link.trim()) {
      onSubmit(link, description);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm mb-2 block">
          {task.type === 'code' ? 'GitHub Link / Code Repository' : 'Link'}
        </label>
        <Input
          type="url"
          placeholder="https://..."
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
      </div>
      <div>
        <label className="text-sm mb-2 block">Description (Optional)</label>
        <Textarea
          placeholder="Add any notes or context..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>
      <Button onClick={handleSubmit} disabled={!link.trim()} className="w-full">
        Submit {task.type === 'code' ? 'Code' : 'Link'}
      </Button>
    </div>
  );
}
