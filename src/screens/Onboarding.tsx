import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store';
import { Check, User, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import regeneratedAvatarImage from '../assets/images/regenerated_image_1780771999283.jpg';
import reg_1780772528625 from '../assets/images/regenerated_image_1780772528625.jpg';
import reg_1780772529945 from '../assets/images/regenerated_image_1780772529945.jpg';
import reg_1780772531361 from '../assets/images/regenerated_image_1780772531361.jpg';
import reg_1780772532452 from '../assets/images/regenerated_image_1780772532452.jpg';
import reg_1780772533677 from '../assets/images/regenerated_image_1780772533677.jpg';
import reg_1780772534840 from '../assets/images/regenerated_image_1780772534840.jpg';
import reg_1780772535720 from '../assets/images/regenerated_image_1780772535720.jpg';
import reg_1780772537027 from '../assets/images/regenerated_image_1780772537027.jpg';
import reg_1780772538132 from '../assets/images/regenerated_image_1780772538132.jpg';

const AVATAR_URLS = [
  regeneratedAvatarImage,
  reg_1780772528625,
  reg_1780772529945,
  reg_1780772531361,
  reg_1780772532452,
  reg_1780772533677,
  reg_1780772534840,
  reg_1780772535720,
  reg_1780772537027,
  reg_1780772538132
];

export function Onboarding() {
  const navigate = useNavigate();
  const setProfile = useAppStore((state) => state.setProfile);
  
  const [handle, setHandle] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);

  const handleStart = () => {
    if (handle.trim() && selectedAvatar) {
      setProfile({ handle: handle.trim(), avatarId: selectedAvatar });
      navigate('/home');
    }
  };

  const isComplete = handle.trim().length > 0 && selectedAvatar !== null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gta-purple-900 via-gta-indigo-600 to-gta-blue-500 flex flex-col items-center justify-center p-6 text-white overflow-hidden relative">
      {/* Decorative background orbs */}
      <div className="absolute top-20 -left-20 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 -right-20 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm space-y-10 z-10"
      >
        <div className="text-center space-y-2">
          <h1 className="font-title text-4xl font-bold tracking-tight tracking-wider">WELCOME GAMER</h1>
          <p className="font-sans text-white/70 text-sm font-medium">Create your gaming profile to continue.</p>
        </div>

        <div className="space-y-4">
          <label className="font-sans text-xs font-bold text-white/50 tracking-widest uppercase ml-1">Gamer Handle</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-white/40" />
            </div>
            <input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="e.g. umar"
              className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all font-medium"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="font-sans text-xs font-bold text-white/50 tracking-widest uppercase ml-1">Choose Your Avatar</label>
          <div className="grid grid-cols-5 gap-3">
            {AVATAR_URLS.map((url, index) => {
              const isSelected = selectedAvatar === url;
              return (
                <motion.button
                  key={url}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  onClick={() => setSelectedAvatar(url)}
                  className={cn(
                    "relative aspect-square rounded-full flex items-center justify-center transition-all bg-white/10",
                    isSelected ? "ring-2 ring-white ring-offset-2 ring-offset-gta-indigo-600 shadow-[0_0_20px_rgba(255,255,255,0.4)]" : "hover:bg-white/20 border border-white/10"
                  )}
                >
                  <img 
                    src={url} 
                    alt="avatar" 
                    className="w-full h-full p-1 object-cover rounded-full"
                  />
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -bottom-1 -right-1 bg-white text-gta-blue-500 rounded-full p-0.5 shadow-lg"
                      >
                        <Check className="w-3 h-3" strokeWidth={4} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 space-y-4">
          <motion.button
            whileHover={isComplete ? { scale: 1.02, boxShadow: '0 0 25px rgba(255,255,255,0.4)' } : {}}
            whileTap={isComplete ? { scale: 0.98 } : {}}
            disabled={!isComplete}
            onClick={handleStart}
            className={cn(
              "font-title w-full py-4 rounded-2xl flex items-center justify-center space-x-2 font-bold transition-all shadow-xl",
              isComplete 
                ? "bg-white text-gta-purple-900 shadow-white/20 hover:shadow-white/30" 
                : "bg-white/20 text-white/40 cursor-not-allowed shadow-none"
            )}
          >
            <span>START EXPLORING</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
          
          <p className="font-sans text-center text-xs text-white/40">
            You can change this later in Profile Settings.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
