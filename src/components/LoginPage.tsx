import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Upload, FileText, CheckCircle, GraduationCap } from 'lucide-react';
import usersData from '../users.json';
import coursesData from '../courses.json';

interface User {
    username: string;
    name: string;
    email: string;
    avatar: string;
    points: number;
    level: number;
    skills?: string[];
}

interface UserWithPassword extends User {
    password: string;
    resumeFileName?: string;
    resumeData?: string;
    resumeUploadedAt?: string;
}

interface LoginPageProps {
    onLogin: (user: User) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
    const [isSignup, setIsSignup] = useState(true);
    const [showResumeUpload, setShowResumeUpload] = useState(false);
    const [showSkillSelection, setShowSkillSelection] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [pendingUser, setPendingUser] = useState<UserWithPassword | null>(null);
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
    const [isUploading, setIsUploading] = useState(false);

    // Get users from localStorage
    const getStoredUsers = (): UserWithPassword[] => {
        const stored = localStorage.getItem('registeredUsers');
        return stored ? JSON.parse(stored) : [];
    };

    // Save users to localStorage
    const saveUser = (user: UserWithPassword) => {
        const users = getStoredUsers();
        users.push(user);
        localStorage.setItem('registeredUsers', JSON.stringify(users));
    };

    // Get all users (from JSON + localStorage)
    const getAllUsers = (): UserWithPassword[] => {
        const storedUsers = getStoredUsers();
        return [...usersData, ...storedUsers];
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const allUsers = getAllUsers();
        const user = allUsers.find(
            (u) => u.username === username && u.password === password
        );

        if (user) {
            const { password, resumeData, ...userWithoutPassword } = user;
            onLogin(userWithoutPassword);
        } else {
            setError('Invalid username or password');
        }
    };

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Validation
        if (username.length < 3) {
            setError('Username must be at least 3 characters');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (!email.includes('@')) {
            setError('Please enter a valid email');
            return;
        }

        // Check if username already exists
        const allUsers = getAllUsers();
        if (allUsers.some(u => u.username === username)) {
            setError('Username already exists');
            return;
        }

        // Create avatar initials
        const avatar = name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2) || username.slice(0, 2).toUpperCase();

        // Create new user
        const newUser: UserWithPassword = {
            username,
            password,
            name,
            email,
            avatar,
            points: 0,
            level: 1
        };

        // Store pending user and show resume upload
        setPendingUser(newUser);
        setShowResumeUpload(true);
        setSuccess('Account created! Please upload your resume to continue.');
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file type
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword'];
        if (!validTypes.includes(file.type)) {
            setError('Please upload a PDF or DOCX file');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            setError('File size must be less than 5MB');
            return;
        }

        setResumeFile(file);
        setError('');
    };

    const handleResumeUpload = async () => {
        if (!resumeFile || !pendingUser) return;

        setIsUploading(true);
        setError('');

        try {
            // Convert file to base64
            const reader = new FileReader();
            reader.onload = () => {
                const base64Data = reader.result as string;

                // Add resume data to user
                const userWithResume: UserWithPassword = {
                    ...pendingUser,
                    resumeFileName: resumeFile.name,
                    resumeData: base64Data,
                    resumeUploadedAt: new Date().toISOString()
                };

                // Update pending user and move to skill selection
                setPendingUser(userWithResume);
                setShowResumeUpload(false);
                setShowSkillSelection(true);
                setSuccess('Resume uploaded! Now select your skills.');
                setIsUploading(false);
            };

            reader.onerror = () => {
                setError('Failed to read file. Please try again.');
                setIsUploading(false);
            };

            reader.readAsDataURL(resumeFile);
        } catch (err) {
            setError('Failed to upload resume. Please try again.');
            setIsUploading(false);
        }
    };

    const handleSkillToggle = (skill: string) => {
        setSelectedSkills(prev => {
            if (prev.includes(skill)) {
                return prev.filter(s => s !== skill);
            } else {
                return [...prev, skill];
            }
        });
    };

    const handleCompleteRegistration = () => {
        if (selectedSkills.length === 0) {
            setError('Please select at least one skill');
            return;
        }

        if (!pendingUser) return;

        // Add skills to user
        const finalUser: UserWithPassword = {
            ...pendingUser,
            skills: selectedSkills
        };

        // Save to localStorage
        saveUser(finalUser);

        // Show success message
        setSuccess('Registration complete! Logging you in...');

        // Auto-login the user after 1 second
        setTimeout(() => {
            const { password, resumeData, ...userWithoutPassword } = finalUser;
            onLogin(userWithoutPassword);
        }, 1000);
    };

    const toggleMode = () => {
        setIsSignup(!isSignup);
        setShowResumeUpload(false);
        setShowSkillSelection(false);
        setError('');
        setSuccess('');
        setUsername('');
        setPassword('');
        setName('');
        setEmail('');
        setResumeFile(null);
        setPendingUser(null);
        setSelectedSkills([]);
    };

    // Skill Selection View
    if (showSkillSelection) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white p-4">
                <Card className="w-full max-w-2xl shadow-xl border-pink-100">
                    <CardHeader className="space-y-1 bg-gradient-to-br from-pink-50 to-white pb-6">
                        <div className="flex justify-center mb-2">
                            <img src="/logo.png" alt="Logo" className="w-48 h-48 object-contain transition-all duration-200" />
                        </div>
                        <CardTitle className="text-2xl font-bold text-center text-pink-600">
                            Select Your Skills
                        </CardTitle>
                        <CardDescription className="text-center text-pink-500">
                            Choose the computer science skills you want to learn (select at least 1)
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto p-2">
                            {coursesData.skills.map((skill) => (
                                <label
                                    key={skill}
                                    className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${selectedSkills.includes(skill)
                                        ? 'border-pink-500 bg-pink-50'
                                        : 'border-pink-200 hover:border-pink-300 hover:bg-pink-50/50'
                                        }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedSkills.includes(skill)}
                                        onChange={() => handleSkillToggle(skill)}
                                        className="w-5 h-5 text-pink-600 rounded focus:ring-pink-500"
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <GraduationCap className="w-4 h-4 text-pink-600" />
                                            <span className="text-sm font-medium text-pink-900">{skill}</span>
                                        </div>
                                    </div>
                                </label>
                            ))}
                        </div>

                        {selectedSkills.length > 0 && (
                            <div className="bg-pink-50 border border-pink-200 rounded-lg p-3">
                                <p className="text-sm font-medium text-pink-700 mb-2">
                                    Selected Skills ({selectedSkills.length}):
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {selectedSkills.map(skill => (
                                        <span key={skill} className="bg-pink-200 text-pink-800 px-3 py-1 rounded-full text-xs font-medium">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="text-sm text-pink-600 font-medium text-center bg-pink-50 p-3 rounded-md border border-pink-200">
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="text-sm text-green-600 font-medium text-center bg-green-50 p-3 rounded-md border border-green-200">
                                {success}
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="flex flex-col gap-3">
                        <Button
                            onClick={handleCompleteRegistration}
                            disabled={selectedSkills.length === 0}
                            className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold py-6 shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Complete Registration
                        </Button>
                        <button
                            type="button"
                            onClick={toggleMode}
                            className="text-sm text-pink-600 hover:text-pink-700 font-medium transition-colors"
                        >
                            Back to Login
                        </button>
                    </CardFooter>
                </Card>
            </div>
        );
    }

    // Resume Upload View
    if (showResumeUpload) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white p-4">
                <Card className="w-full max-w-md shadow-xl border-pink-100">
                    <CardHeader className="space-y-1 bg-gradient-to-br from-pink-50 to-white pb-6">
                        <div className="flex justify-center mb-2">
                            <img src="/logo.png" alt="Logo" className="w-48 h-48 object-contain transition-all duration-200" />
                        </div>
                        <div className="flex justify-center mb-2">
                            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center">
                                <Upload className="w-8 h-8 text-pink-600" />
                            </div>
                        </div>
                        <CardTitle className="text-2xl font-bold text-center text-pink-600">
                            Upload Your Resume
                        </CardTitle>
                        <CardDescription className="text-center text-pink-500">
                            Please upload your resume to complete registration
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-6">
                        <div className="space-y-2">
                            <Label htmlFor="resume" className="text-pink-700 font-medium">
                                Resume (PDF or DOCX)
                            </Label>
                            <div className="relative">
                                <Input
                                    id="resume"
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    onChange={handleFileChange}
                                    className="border-pink-200 focus:border-pink-400 focus:ring-pink-400"
                                />
                            </div>
                            <p className="text-xs text-pink-500">
                                Maximum file size: 5MB
                            </p>
                        </div>

                        {resumeFile && (
                            <div className="bg-pink-50 border border-pink-200 rounded-lg p-3 flex items-center gap-3">
                                <FileText className="w-5 h-5 text-pink-600" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-pink-700">{resumeFile.name}</p>
                                    <p className="text-xs text-pink-500">
                                        {(resumeFile.size / 1024).toFixed(2)} KB
                                    </p>
                                </div>
                                <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                        )}

                        {error && (
                            <div className="text-sm text-pink-600 font-medium text-center bg-pink-50 p-3 rounded-md border border-pink-200">
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="text-sm text-green-600 font-medium text-center bg-green-50 p-3 rounded-md border border-green-200">
                                {success}
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="flex flex-col gap-3">
                        <Button
                            onClick={handleResumeUpload}
                            disabled={!resumeFile || isUploading}
                            className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold py-6 shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isUploading ? 'Uploading...' : 'Continue to Skill Selection'}
                        </Button>
                        <button
                            type="button"
                            onClick={toggleMode}
                            className="text-sm text-pink-600 hover:text-pink-700 font-medium transition-colors"
                        >
                            Back to Login
                        </button>
                    </CardFooter>
                </Card>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-white p-4">
            <Card className="w-full max-w-md shadow-xl border-pink-100">
                <CardHeader className="space-y-1 bg-gradient-to-br from-pink-50 to-white pb-6">
                    <div className="flex justify-center mb-4">
                        <img src="/logo.png" alt="Logo" className="w-48 h-48 object-contain transition-all duration-200" />
                    </div>
                    <CardTitle className="text-3xl font-bold text-center text-pink-600">
                        {isSignup ? 'Create Account' : 'Welcome Back'}
                    </CardTitle>
                    <CardDescription className="text-center text-pink-500">
                        {isSignup
                            ? 'Sign up to start your learning journey'
                            : 'Enter your credentials to access the platform'}
                    </CardDescription>
                </CardHeader>
                <form onSubmit={isSignup ? handleSignup : handleLogin}>
                    <CardContent className="space-y-4 pt-6">
                        {isSignup && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-pink-700 font-medium">
                                        Full Name
                                    </Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        className="border-pink-200 focus:border-pink-400 focus:ring-pink-400"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-pink-700 font-medium">
                                        Email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="border-pink-200 focus:border-pink-400 focus:ring-pink-400"
                                    />
                                </div>
                            </>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="username" className="text-pink-700 font-medium">
                                Username
                            </Label>
                            <Input
                                id="username"
                                type="text"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="border-pink-200 focus:border-pink-400 focus:ring-pink-400"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-pink-700 font-medium">
                                Password
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="border-pink-200 focus:border-pink-400 focus:ring-pink-400"
                            />
                            {isSignup && (
                                <p className="text-xs text-pink-500">
                                    Minimum 6 characters
                                </p>
                            )}
                        </div>
                        {error && (
                            <div className="text-sm text-pink-600 font-medium text-center bg-pink-50 p-3 rounded-md border border-pink-200">
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="text-sm text-green-600 font-medium text-center bg-green-50 p-3 rounded-md border border-green-200">
                                {success}
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold py-6 shadow-lg hover:shadow-xl transition-all"
                        >
                            {isSignup ? 'Create Account' : 'Sign In'}
                        </Button>

                        <button
                            type="button"
                            onClick={toggleMode}
                            className="text-sm text-pink-600 hover:text-pink-700 font-medium transition-colors"
                        >
                            {isSignup
                                ? 'Already have an account? Sign in'
                                : "Don't have an account? Sign up"}
                        </button>

                        {!isSignup && (
                            <div className="w-full bg-gradient-to-br from-pink-50 to-white border border-pink-100 rounded-lg p-4 space-y-2">
                                <h3 className="text-sm font-semibold text-pink-700 text-center mb-2">
                                    Platform Details
                                </h3>
                                <div className="space-y-1 text-xs text-pink-600">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">Total Learners:</span>
                                        <span className="bg-pink-100 px-2 py-1 rounded">1,234+</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">Active Courses:</span>
                                        <span className="bg-pink-100 px-2 py-1 rounded">37</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">Skills Offered:</span>
                                        <span className="bg-pink-100 px-2 py-1 rounded">15</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardFooter>
                </form>

            </Card>
        </div>
    );
}
