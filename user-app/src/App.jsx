import React, { useState, useEffect } from 'react';
import { Upload, LogOut, CheckCircle, Image as ImageIcon, Phone, Calendar, Camera, X, User, Mail, Building2, MapPin, Hash, ChevronDown, Send, AlertCircle, Clock, FileText, ExternalLink, KeyRound, Eye, EyeOff, Lock } from 'lucide-react';
import api from './api';

// Storage key for current user session (still use localStorage for session)
const STORAGE_KEY_CURRENT_USER = 'invoice_current_user';

// Viking Helm Logo Component
const VikingHelm = ({ className = "w-16 h-16", color = "currentColor" }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Left Horn */}
    <path
      d="M15 35 Q10 25 8 15 Q7 10 10 8 Q12 7 14 10 L20 30 Z"
      fill={color}
      stroke={color}
      strokeWidth="1.5"
    />

    {/* Right Horn */}
    <path
      d="M85 35 Q90 25 92 15 Q93 10 90 8 Q88 7 86 10 L80 30 Z"
      fill={color}
      stroke={color}
      strokeWidth="1.5"
    />

    {/* Helm Main Body */}
    <ellipse cx="50" cy="55" rx="32" ry="35" fill={color} />

    {/* Face Opening */}
    <rect x="35" y="50" width="30" height="25" rx="3" fill="white" opacity="0.9" />

    {/* Eye Slits */}
    <rect x="38" y="56" width="10" height="4" rx="1" fill={color} />
    <rect x="52" y="56" width="10" height="4" rx="1" fill={color} />

    {/* Nose Guard */}
    <path
      d="M48 60 L50 70 L52 60 Z"
      fill={color}
      opacity="0.8"
    />

    {/* Helm Details - Rivets */}
    <circle cx="25" cy="50" r="2" fill="white" opacity="0.6" />
    <circle cx="75" cy="50" r="2" fill="white" opacity="0.6" />
    <circle cx="30" cy="65" r="2" fill="white" opacity="0.6" />
    <circle cx="70" cy="65" r="2" fill="white" opacity="0.6" />

    {/* Top Ridge */}
    <path
      d="M30 38 Q50 35 70 38"
      stroke="white"
      strokeWidth="2"
      fill="none"
      opacity="0.5"
    />
  </svg>
);

// Footer Component
const Footer = () => (
  <footer className="bg-gray-900 text-white mt-auto">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 flex items-center justify-center">
              <img src="/logo.png" alt="CLICKZ Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-xl font-bold">CLICKZ</span>
          </div>
          <p className="text-gray-400 text-sm">
            Simplifying invoice management for modern businesses.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-4">Information</h4>
          <ul className="space-y-2">
            <li>
              <a
                href="/about"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white text-sm flex items-center gap-2 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                About Us
              </a>
            </li>
            <li>
              <a
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white text-sm flex items-center gap-2 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white text-sm flex items-center gap-2 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Terms of Service
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <a href="mailto:admin@clickz.co.no" className="hover:text-white transition-colors">
                admin@clickz.co.no
              </a>
            </li>
            <li>
              <a
                href="https://www.clickz.co.no"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                www.clickz.co.no
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} CLICKZ. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// Success Modal Component
const SuccessModal = ({ isOpen, onClose, count }) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 animate-scale">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" strokeWidth={2.5} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Success!</h2>
          <p className="text-gray-600 mb-6">
            {count} {count === 1 ? 'image' : 'images'} uploaded
          </p>
          <button
            onClick={onClose}
            className="px-8 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all font-medium shadow-lg"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

// Same minimum as backend/passwords.js
const MIN_PASSWORD_LENGTH = 8;

// Returns an error message for a new password and its confirmation, or ''
const newPasswordError = (password, confirmPassword) => {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }
  if (password !== confirmPassword) {
    return 'The passwords do not match';
  }
  return '';
};

const PhoneInput = ({ value, onChange }) => (
  <div className="relative">
    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
    <input
      type="tel"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="+47 912 34 567"
      autoComplete="username"
      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-lg"
      required
    />
  </div>
);

// Password field with a show/hide toggle
const PasswordInput = ({ value, onChange, placeholder = '••••••••', autoComplete = 'current-password' }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full pl-12 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-lg"
        required
      />
      <button
        type="button"
        onClick={() => setVisible(prev => !prev)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
        title={visible ? 'Hide password' : 'Show password'}
      >
        {visible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
      </button>
    </div>
  );
};

const FieldLabel = ({ children }) => (
  <label className="block text-sm font-semibold text-gray-700 mb-3">{children}</label>
);

const FormMessage = ({ type = 'error', children }) => {
  if (!children) return null;

  const colors = type === 'error'
    ? 'bg-red-50 border-red-200 text-red-600'
    : 'bg-blue-50 border-blue-200 text-blue-700';

  return (
    <div className={`${colors} border-2 px-4 py-3 rounded-xl text-sm font-medium`}>
      {children}
    </div>
  );
};

const SubmitButton = ({ isSubmitting, children }) => (
  <button
    type="submit"
    disabled={isSubmitting}
    className="w-full py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold text-lg shadow-lg shadow-blue-200 hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
  >
    {isSubmitting ? 'Please wait...' : children}
  </button>
);

const LinkButton = ({ onClick, children }) => (
  <button type="button" onClick={onClick} className="text-sm font-semibold text-blue-600 hover:text-blue-700">
    {children}
  </button>
);

// Card shared by the login, first-time setup, forgot and reset screens
const AuthCard = ({ subtitle, children }) => (
  <div className="min-h-screen flex flex-col">
    <div className="flex-1 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8 animate-slide-up">
          <div className="text-center mb-8">
            <div className="w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <img src="/logo.png" alt="Company Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">CLICKZ</h1>
            <p className="text-gray-600">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>

    {/* Footer */}
    <Footer />
  </div>
);

// Runs a form action with a busy flag and shows its error message
const useFormAction = () => {
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const run = async (action) => {
    setIsSubmitting(true);
    setError('');
    try {
      await action();
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return { error, setError, isSubmitting, run };
};

// Login Screen Component
// Modes: 'login' (phone number + password), 'setup' (first password for accounts created
// before passwords existed), 'forgot' (email a 6-digit code to the recovery email) and
// 'reset' (enter that code and a new password)
const LoginScreen = ({ onLogin }) => {
  const [mode, setMode] = useState('login');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [code, setCode] = useState('');
  const [notice, setNotice] = useState('');
  const { error, setError, isSubmitting, run } = useFormAction();

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setPassword('');
    setConfirmPassword('');
    setCode('');
    setNotice('');
    setError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    run(async () => {
      try {
        onLogin(await api.login(phone.trim(), password));
      } catch (err) {
        if (err.code !== 'PASSWORD_NOT_SET') throw err;
        if (!err.canSetUp) {
          throw new Error('Your account has no password yet. Use "Forgot password?" or ask your administrator to set one.');
        }
        switchMode('setup');
      }
    });
  };

  const handleSetup = (e) => {
    e.preventDefault();
    const passwordError = newPasswordError(password, confirmPassword);
    if (passwordError) {
      setError(passwordError);
      return;
    }
    run(async () => onLogin(await api.setupPassword(phone.trim(), password)));
  };

  // Sends a (new) code and moves on to the code entry step
  const requestCode = () => run(async () => {
    const result = await api.forgotPassword(phone.trim());
    setMode('reset');
    setCode('');
    setNotice(result.message);
  });

  const handleForgot = (e) => {
    e.preventDefault();
    requestCode();
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      setError('Enter the 6-digit code from the email');
      return;
    }
    const passwordError = newPasswordError(password, confirmPassword);
    if (passwordError) {
      setError(passwordError);
      return;
    }
    run(async () => onLogin(await api.resetPassword(phone.trim(), code, password)));
  };

  if (mode === 'setup') {
    return (
      <AuthCard subtitle="Create your password">
        <form onSubmit={handleSetup} className="space-y-6">
          <FormMessage type="info">
            Welcome! Your account ({phone.trim()}) doesn't have a password yet.
            Create one now. Next time, log in with your phone number and this password.
          </FormMessage>
          <div>
            <FieldLabel>New Password</FieldLabel>
            <PasswordInput
              value={password}
              onChange={setPassword}
              placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
              autoComplete="new-password"
            />
          </div>
          <div>
            <FieldLabel>Confirm Password</FieldLabel>
            <PasswordInput value={confirmPassword} onChange={setConfirmPassword} autoComplete="new-password" />
          </div>
          <FormMessage>{error}</FormMessage>
          <SubmitButton isSubmitting={isSubmitting}>Save Password &amp; Continue</SubmitButton>
          <div className="text-center">
            <LinkButton onClick={() => switchMode('login')}>Back to login</LinkButton>
          </div>
        </form>
      </AuthCard>
    );
  }

  if (mode === 'forgot') {
    return (
      <AuthCard subtitle="Reset your password">
        <form onSubmit={handleForgot} className="space-y-6">
          <p className="text-sm text-gray-600">
            Enter your phone number. We'll email a 6-digit code to the recovery email on your account.
          </p>
          <div>
            <FieldLabel>Phone Number</FieldLabel>
            <PhoneInput value={phone} onChange={setPhone} />
          </div>
          <FormMessage>{error}</FormMessage>
          <SubmitButton isSubmitting={isSubmitting}>Send Code</SubmitButton>
          <p className="text-xs text-gray-500 text-center">
            No recovery email on your account? Ask your administrator to set a new password for you.
          </p>
          <div className="text-center">
            <LinkButton onClick={() => switchMode('login')}>Back to login</LinkButton>
          </div>
        </form>
      </AuthCard>
    );
  }

  if (mode === 'reset') {
    return (
      <AuthCard subtitle="Enter the code and a new password">
        <form onSubmit={handleReset} className="space-y-6">
          <FormMessage type="info">{notice}</FormMessage>
          <div>
            <FieldLabel>6-Digit Code</FieldLabel>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              placeholder="000000"
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-2xl text-center tracking-[0.5em] font-semibold"
              required
            />
          </div>
          <div>
            <FieldLabel>New Password</FieldLabel>
            <PasswordInput
              value={password}
              onChange={setPassword}
              placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
              autoComplete="new-password"
            />
          </div>
          <div>
            <FieldLabel>Confirm Password</FieldLabel>
            <PasswordInput value={confirmPassword} onChange={setConfirmPassword} autoComplete="new-password" />
          </div>
          <FormMessage>{error}</FormMessage>
          <SubmitButton isSubmitting={isSubmitting}>Save New Password</SubmitButton>
          <p className="text-xs text-gray-500 text-center">
            No email? Check your spam folder, or ask your administrator to set a new password for you.
          </p>
          <div className="flex justify-center gap-6">
            <LinkButton onClick={requestCode}>Send a new code</LinkButton>
            <LinkButton onClick={() => switchMode('login')}>Back to login</LinkButton>
          </div>
        </form>
      </AuthCard>
    );
  }

  return (
    <AuthCard subtitle="Log in with your phone number and password">
      <form onSubmit={handleLogin} className="space-y-6">
        <div>
          <FieldLabel>Phone Number</FieldLabel>
          <PhoneInput value={phone} onChange={setPhone} />
        </div>
        <div>
          <FieldLabel>Password</FieldLabel>
          <PasswordInput value={password} onChange={setPassword} />
        </div>
        <FormMessage>{error}</FormMessage>
        <SubmitButton isSubmitting={isSubmitting}>Log In</SubmitButton>
        <div className="text-center">
          <LinkButton onClick={() => switchMode('forgot')}>Forgot password?</LinkButton>
        </div>
      </form>
    </AuthCard>
  );
};

// Change own password from the dashboard
const ChangePasswordModal = ({ isOpen, onClose, onChanged }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { error, setError, isSubmitting, run } = useFormAction();

  useEffect(() => {
    if (isOpen) {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setError('');
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const passwordError = newPasswordError(newPassword, confirmPassword);
    if (passwordError) {
      setError(passwordError);
      return;
    }
    run(async () => onChanged(await api.changePassword(currentPassword, newPassword)));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-scale">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Change Password</h2>
            <p className="text-sm text-gray-600 mt-1">Other devices logged in to the web app will be logged out</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <FieldLabel>Current Password</FieldLabel>
            <PasswordInput value={currentPassword} onChange={setCurrentPassword} />
          </div>
          <div>
            <FieldLabel>New Password</FieldLabel>
            <PasswordInput
              value={newPassword}
              onChange={setNewPassword}
              placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
              autoComplete="new-password"
            />
          </div>
          <div>
            <FieldLabel>Confirm New Password</FieldLabel>
            <PasswordInput value={confirmPassword} onChange={setConfirmPassword} autoComplete="new-password" />
          </div>
          <FormMessage>{error}</FormMessage>
          <SubmitButton isSubmitting={isSubmitting}>Change Password</SubmitButton>
        </form>
      </div>
    </div>
  );
};

// Main Dashboard Component
// Fallback when the backend limits can't be loaded (same defaults as backend/uploadLimits.js)
const DEFAULT_UPLOAD_LIMITS = { maxFiles: 5, maxTotalBytes: 14 * 1024 * 1024 };

const formatMB = (bytes) => (bytes / 1024 / 1024).toFixed(1);

const formatFileSize = (bytes) =>
  bytes >= 1024 * 1024 ? `${formatMB(bytes)} MB` : `${(bytes / 1024).toFixed(1)} KB`;

const Dashboard = ({ user, onLogout }) => {
  const MIN_FILES = 1;

  const [uploadLimits, setUploadLimits] = useState(DEFAULT_UPLOAD_LIMITS);
  const MAX_FILES = uploadLimits.maxFiles;
  const [uploads, setUploads] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [uploadCount, setUploadCount] = useState(0);
  const [expandedSession, setExpandedSession] = useState(null);
  const [clientAdvertisements, setClientAdvertisements] = useState([]);
  const [showChangePassword, setShowChangePassword] = useState(false);

  useEffect(() => {
    loadUploads();
    loadClientAdvertisements();
    loadUploadLimits();
  }, []);

  const loadUploadLimits = async () => {
    try {
      setUploadLimits(await api.getUploadLimits());
    } catch (error) {
      console.error('Failed to load upload limits, using defaults:', error);
    }
  };

  const totalSelectedSize = selectedFiles.reduce((sum, file) => sum + file.size, 0);
  const exceedsSizeLimit = totalSelectedSize > uploadLimits.maxTotalBytes;
  const exceedsFileLimit = selectedFiles.length > MAX_FILES;
  const sizeLimitMessage =
    `Total size ${formatMB(totalSelectedSize)} MB exceeds the ${formatMB(uploadLimits.maxTotalBytes)} MB limit per upload.\n` +
    `Remove ${formatMB(totalSelectedSize - uploadLimits.maxTotalBytes)} MB of files or send them in a separate upload.`;

  const loadClientAdvertisements = async () => {
    try {
      const ads = await api.getClientAdvertisements();
      setClientAdvertisements(ads);
    } catch (error) {
      console.error('Failed to load client advertisements:', error);
    }
  };

  let scrollTimeout;
  const handleScroll = () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      loadUploads();
    }, 500);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  // Group uploads by session
  const groupUploadsBySession = (uploads) => {
    const sessions = {};
    uploads.forEach(upload => {
      const sessionNum = upload.session_number || 1;
      if (!sessions[sessionNum]) {
        sessions[sessionNum] = [];
      }
      sessions[sessionNum].push(upload);
    });

    // Convert to array and sort by session number descending (newest first)
    return Object.entries(sessions)
      .map(([sessionNum, uploads]) => ({
        sessionNumber: parseInt(sessionNum),
        uploads: uploads.sort((a, b) => new Date(b.uploaded_at) - new Date(a.uploaded_at)),
        uploadedAt: uploads[0].uploaded_at // Use first upload's timestamp
      }))
      .sort((a, b) => b.sessionNumber - a.sessionNumber);
  };

  const toggleSession = (sessionNumber) => {
    setExpandedSession(expandedSession === sessionNumber ? null : sessionNumber);
  };

  const loadUploads = async () => {
    try {
      const userUploads = await api.getUserUploads(user._id);
      setUploads(userUploads);
    } catch (error) {
      console.error('Failed to load uploads:', error);
      alert('Failed to load your uploads. Please try again.');
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;

    // Validate file count
    if (files.length > MAX_FILES) {
      alert(`You can only upload a maximum of ${MAX_FILES} files at once.\nPlease select ${MAX_FILES} files or fewer.`);
      return;
    }

    if (files.length < MIN_FILES) {
      alert(`Please select at least ${MIN_FILES} file to upload.`);
      return;
    }

    // Process files
    const processedFiles = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const arrayBuffer = await file.arrayBuffer();
        const fileData = {
          name: file.name,
          type: file.type || 'image/jpeg',
          size: file.size,
          arrayBuffer: arrayBuffer,
          fromCamera: false
        };
        processedFiles.push(fileData);
      } catch (error) {
        console.error(`Failed to process file ${i}:`, error);
      }
    }

    setSelectedFiles(processedFiles);
  };

  const handleFileSelect = async (e) => {
    const files = e.target.files;
    const inputId = e.target.id; // camera-input or gallery-input

    // Validate file count
    if (files.length > MAX_FILES) {
      alert(`You can only upload a maximum of ${MAX_FILES} files at once.\nPlease select ${MAX_FILES} files or fewer.`);
      e.target.value = ''; // Reset input
      return;
    }

    if (files.length < MIN_FILES) {
      alert(`Please select at least ${MIN_FILES} file to upload.`);
      e.target.value = ''; // Reset input
      return;
    }

    const processedFiles = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        // Read file as ArrayBuffer
        const arrayBuffer = await file.arrayBuffer();

        // Store as object with buffer and metadata
        const fileData = {
          name: file.name,
          type: file.type || 'image/jpeg',
          size: file.size,
          arrayBuffer: arrayBuffer,
          fromCamera: inputId === 'camera-input' // Flag for camera files
        };

        processedFiles.push(fileData);
      } catch (error) {
        console.error(`Failed to process file ${i}:`, error);
      }
    }

    setSelectedFiles(processedFiles);
    e.target.value = ''; // Reset input for re-selection
  };

  const handleUpload = async () => {
    // Validate file count
    if (selectedFiles.length === 0) {
      alert('Please select at least 1 file to upload.');
      return;
    }

    if (exceedsFileLimit) {
      alert(`You can only upload a maximum of ${MAX_FILES} files at once.`);
      return;
    }

    if (exceedsSizeLimit) {
      alert(sizeLimitMessage);
      return;
    }

    try {
      const result = await api.uploadImages(user._id, selectedFiles);

      setUploadCount(result.count);
      setShowModal(true);
      setSelectedFiles([]);

      // Reload uploads
      loadUploads();
    } catch (error) {
      console.error('Upload failed:', error);
      alert(`Failed to upload images: ${error.message || 'Please try again'}`);
    }
  };

  const removeFile = (indexToRemove) => {
    setSelectedFiles(selectedFiles.filter((_, index) => index !== indexToRemove));
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center">
                <img src="/logo.png" alt="CLICKZ Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Invoice Upload</h1>
                <p className="text-sm text-gray-600">{user.phone_number}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowChangePassword(true)}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
                title="Change password"
              >
                <KeyRound className="w-5 h-5" />
                <span className="hidden sm:inline font-medium">Password</span>
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* User Profile Section */}
        {(user.company_name || user.company_email || user.address) && (
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-xl p-6 sm:p-8 mb-8 animate-slide-up border-2 border-blue-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">My Profile</h2>
                <p className="text-sm text-gray-600">Account Information</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Company Name */}
              {user.company_name && (
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Company Name</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{user.company_name}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Organization Number */}
              {user.org_nr && (
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Hash className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Org Number</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{user.org_nr}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Phone Number */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone Number</p>
                    <p className="text-sm font-bold text-gray-900 truncate">{user.phone_number}</p>
                  </div>
                </div>
              </div>

              {/* Email */}
              {user.company_email && (
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Email</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{user.company_email}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Address */}
              {user.address && (
                <div className="bg-white rounded-xl p-4 shadow-sm md:col-span-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Address</p>
                      <p className="text-sm font-bold text-gray-900">
                        {user.address}
                        {user.zip_code && <span className="text-gray-600 ml-2">• {user.zip_code}</span>}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Upload Section */}
        <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-8 animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload Images</h2>

          <div
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            className={`relative border-3 border-dashed rounded-2xl p-12 text-center transition-all ${
              isDragging
                ? 'border-blue-500 bg-blue-50 scale-105'
                : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            }`}
          >
            {/* Hidden input for camera (no multiple - iOS issue) */}
            <input
              type="file"
              id="camera-input"
              accept="image/*"
              capture="environment"
              onChange={handleFileSelect}
              className="hidden"
            />

            {/* Hidden input for gallery/file picker */}
            <input
              type="file"
              id="gallery-input"
              multiple
              accept="image/*,.pdf,application/pdf"
              onChange={handleFileSelect}
              className="hidden"
            />

            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-blue-600" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Upload Images
            </h3>
            <p className="text-gray-600 mb-2">
              Take a photo or choose from gallery
            </p>
            <p className="text-sm text-blue-600 font-semibold mb-6">
              Min: {MIN_FILES} file • Max: {MAX_FILES} files or {formatMB(uploadLimits.maxTotalBytes)} MB per upload
            </p>

            <div className="flex gap-3 justify-center flex-wrap">
              <label
                htmlFor="camera-input"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold cursor-pointer shadow-lg shadow-blue-200"
              >
                <Camera className="w-5 h-5" />
                Take Photo
              </label>

              <label
                htmlFor="gallery-input"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-700 text-white rounded-xl hover:bg-gray-800 transition-all font-semibold cursor-pointer shadow-lg"
              >
                <ImageIcon className="w-5 h-5" />
                Choose Files
              </label>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              All image formats supported (JPG, PNG, HEIC, WebP, etc.)
            </p>
          </div>

          {/* Selected Files */}
          {selectedFiles.length > 0 && (
            <div className="mt-6 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">
                  Selected Files
                </h3>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold ${selectedFiles.length >= MAX_FILES ? 'text-red-600' : 'text-blue-600'}`}>
                    {selectedFiles.length} / {MAX_FILES}
                  </span>
                  <span className={`text-sm font-bold ${exceedsSizeLimit ? 'text-red-600' : 'text-blue-600'}`}>
                    {formatMB(totalSelectedSize)} / {formatMB(uploadLimits.maxTotalBytes)} MB
                  </span>
                  {selectedFiles.length >= MAX_FILES && !exceedsSizeLimit && (
                    <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded">Max reached</span>
                  )}
                </div>
              </div>
              {exceedsSizeLimit && (
                <p className="mb-4 text-sm text-red-700 bg-red-50 rounded-xl p-3 whitespace-pre-line">
                  {sizeLimitMessage}
                </p>
              )}
              <div className="space-y-3 mb-6">
                {Array.from(selectedFiles).map((file, idx) => {
                  const isPDF = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

                  return (
                    <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-xl p-4 group hover:bg-gray-100 transition-colors">
                      {isPDF ? (
                        <FileText className="w-5 h-5 text-red-600 flex-shrink-0" />
                      ) : (
                        <ImageIcon className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      )}
                      <span className="text-sm font-medium text-gray-700 truncate flex-1">
                        {file.name}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatFileSize(file.size)}
                      </span>
                      <button
                        onClick={() => removeFile(idx)}
                        className="p-1.5 text-red-600 hover:bg-red-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        title="Remove file"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedFiles([])}
                  className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all font-semibold"
                >
                  Clear All
                </button>
                <button
                  onClick={handleUpload}
                  disabled={exceedsSizeLimit || exceedsFileLimit}
                  className="flex-1 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all font-bold text-lg shadow-lg shadow-green-200 disabled:bg-gray-400 disabled:shadow-none disabled:cursor-not-allowed"
                >
                  Upload {selectedFiles.length} {selectedFiles.length === 1 ? 'File' : 'Files'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Upload History */}
        <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Uploads</h2>

          {uploads.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-gray-600 text-lg">No uploads yet</p>
              <p className="text-gray-500 text-sm mt-2">Upload your first invoice above</p>
            </div>
          ) : (
            <div className="space-y-4">
              {groupUploadsBySession(uploads).map((session) => (
                <div key={session.sessionNumber} className="border border-gray-200 rounded-2xl overflow-hidden">
                  {/* Session Header */}
                  <button
                    onClick={() => toggleSession(session.sessionNumber)}
                    className="w-full flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg">
                        {session.sessionNumber}
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-gray-900 text-lg">
                          Upload Session {session.sessionNumber}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span className="flex items-center gap-1">
                            <ImageIcon className="w-4 h-4" />
                            {session.uploads.length} {session.uploads.length === 1 ? 'file' : 'files'}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(session.uploadedAt)}
                          </span>

                          {/* Email Status Badge */}
                          {session.uploads[0].email_status === 'sent' && (
                            <span className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold">
                              <Send className="w-3 h-3" />
                              Email Sent
                            </span>
                          )}
                          {session.uploads[0].email_status === 'failed' && (
                            <span className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-semibold">
                              <AlertCircle className="w-3 h-3" />
                              Email Failed
                            </span>
                          )}
                          {session.uploads[0].email_status === 'pending' && (
                            <span className="flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-xs font-semibold">
                              <Clock className="w-3 h-3" />
                              Sending...
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-gray-600 transition-transform ${
                        expandedSession === session.sessionNumber ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Session Content */}
                  {expandedSession === session.sessionNumber && (
                    <div className="p-6 bg-white">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {session.uploads.map((upload) => {
                          const isPDF = upload.image_url.toLowerCase().endsWith('.pdf');

                          return (
                            <div key={upload._id} className="group relative bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all">
                              <div className="aspect-square overflow-hidden bg-gray-200 flex items-center justify-center">
                                {isPDF ? (
                                  <div className="flex flex-col items-center justify-center p-8">
                                    <FileText className="w-20 h-20 text-red-600 mb-2" />
                                    <span className="text-sm text-gray-700 font-semibold text-center">PDF Document</span>
                                  </div>
                                ) : (
                                  <img
                                    src={api.getImageUrl(upload.image_url)}
                                    alt="Invoice"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                  />
                                )}
                              </div>
                              <div className="p-4">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Calendar className="w-4 h-4" />
                                  {formatDate(upload.uploaded_at)}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Our Clients Section */}
      {clientAdvertisements.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Clients</h2>
            <p className="text-gray-600">Trusted by leading companies</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {clientAdvertisements.map((ad) => (
              <div
                key={ad._id}
                className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all flex flex-col items-center justify-center ${
                  ad.url ? 'cursor-pointer hover:scale-105' : ''
                }`}
              >
                {/* Image - Clickable if URL exists */}
                {ad.url ? (
                  <a
                    href={ad.url.startsWith('http') ? ad.url : `https://${ad.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                  >
                    <img
                      src={api.getImageUrl(ad.image_url)}
                      alt={ad.name || 'Client Logo'}
                      className="max-w-full max-h-24 object-contain"
                    />
                  </a>
                ) : (
                  <img
                    src={api.getImageUrl(ad.image_url)}
                    alt={ad.name || 'Client Logo'}
                    className="max-w-full max-h-24 object-contain"
                  />
                )}

                {/* Name */}
                {ad.name && (
                  <p className="mt-3 text-sm font-semibold text-gray-900 text-center truncate w-full">
                    {ad.name}
                  </p>
                )}

                {/* URL */}
                {ad.url && (
                  <a
                    href={ad.url.startsWith('http') ? ad.url : `https://${ad.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 text-xs text-blue-600 hover:text-blue-800 text-center truncate w-full flex items-center justify-center gap-1"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span className="truncate">{ad.url}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <SuccessModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        count={uploadCount}
      />

      <ChangePasswordModal
        isOpen={showChangePassword}
        onClose={() => setShowChangePassword(false)}
        onChanged={() => {
          setShowChangePassword(false);
          alert('Your password has been changed.');
        }}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};

// Main App Component
function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Load current user from localStorage. Sessions saved before password login
    // have no token, so those users log in again (and set a password if needed).
    const saved = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
    if (saved && api.getToken()) {
      setCurrentUser(JSON.parse(saved));
    } else {
      localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
    }

    // The backend rejected our token (expired, or the password was changed elsewhere)
    const handleUnauthorized = () => {
      setCurrentUser(null);
      localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
    };

    window.addEventListener('user-unauthorized', handleUnauthorized);
    return () => window.removeEventListener('user-unauthorized', handleUnauthorized);
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
    api.clearToken();
  };

  return (
    <>
      {!currentUser ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <Dashboard user={currentUser} onLogout={handleLogout} />
      )}
    </>
  );
}

export default App;
