import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, ArrowLeft, Camera, Check, Upload, Save, Edit2, X, Eye, Heart, Gamepad2 } from 'lucide-react';
import { useAppStore } from '../store';
import { gamesData } from '../data';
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

const DEFAULT_AVATARS = [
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

const GAMING_AVATARS = [
  'Gamer1', 'Gamer2', 'Gamer3', 'Gamer4', 'Gamer5', 'Gamer6'
].map(seed => `https://api.dicebear.com/7.x/pixel-art/svg?seed=${seed}`);

const COUNTRIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 
  'France', 'Japan', 'South Korea', 'Brazil', 'India', 'Other'
];

export function Profile() {
  const { profile, setProfile, clearProfile, gamesViewed, favorites, lastOpenedGameId } = useAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!profile) {
      navigate('/');
    }
  }, [profile, navigate]);

  const [activeTab, setActiveTab] = useState<'Modern' | 'Gaming' | 'Custom'>('Modern');
  const [handle, setHandle] = useState(profile?.handle || '');
  const [name, setName] = useState(profile?.name || '');
  const [age, setAge] = useState(profile?.age || '');
  const [country, setCountry] = useState(profile?.country || '');
  const [bio, setBio] = useState(profile?.bio || '');
  
  const currentAvatarUrl = profile?.avatarId 
    ? (profile.avatarId.startsWith('http') || profile.avatarId.startsWith('data:') || profile.avatarId.startsWith('/')
        ? profile.avatarId 
        : `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.avatarId}&backgroundColor=transparent`)
    : DEFAULT_AVATARS[0];

  const [selectedAvatar, setSelectedAvatar] = useState<string>(currentAvatarUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Use isEditing for Modal
  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleLogout = () => {
    clearProfile();
    navigate('/');
  };

  const handleSave = () => {
    if (selectedAvatar && profile) {
      setProfile({
        ...profile,
        handle: handle.trim() || profile.handle,
        name: name.trim(),
        age: age.trim(),
        country: country,
        bio: bio.trim(),
        avatarId: selectedAvatar
      });
      setIsEditing(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedAvatar(event.target.result as string);
          setActiveTab('Custom');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (!profile) return null;

  const lastPlayedGameName = lastOpenedGameId 
    ? gamesData.find(g => g.id === lastOpenedGameId)?.name || 'Unknown'
    : 'None';

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="min-h-[100dvh] bg-gray-50 flex flex-col relative"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-10 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center space-x-2"
          >
            <Check className="w-5 h-5 text-green-400" />
            <span className="font-medium text-sm">Profile updated</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto pb-4">
        {/* Header section with gradient */}
        <div className="bg-gradient-to-br from-gta-purple-900 via-gta-indigo-600 to-gta-blue-500 pt-16 pb-16 px-6 shadow-xl relative flex flex-col items-center rounded-b-[40px]">
          <div className="absolute top-6 left-6 z-20">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors backdrop-blur-md"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
          </div>
          
          <div className="absolute inset-0 overflow-hidden rounded-b-[40px]">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 mt-2">
            <motion.div 
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(true)}
              className="w-32 h-32 bg-white/20 backdrop-blur-xl rounded-full p-2 border-2 border-white/50 shadow-2xl relative cursor-pointer"
            >
              <img 
                src={currentAvatarUrl} 
                alt="profile" 
                className="w-full h-full object-cover rounded-full bg-white/10"
              />
              <button 
                className="absolute bottom-0 right-0 bg-white text-gta-purple-900 p-2.5 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:scale-110 transition-transform"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
          
          <h1 className="font-title relative z-10 text-3xl font-bold text-white mt-5 tracking-wide">
            {profile.handle}
          </h1>
          {profile.name && (
            <p className="relative z-10 text-white/80 text-sm font-medium mt-1">
              {profile.name}
            </p>
          )}
          {profile.bio && (
            <p className="relative z-10 text-white/90 text-sm mt-3 px-6 text-center max-w-sm line-clamp-2 italic">
              "{profile.bio}"
            </p>
          )}
        </div>

        {/* Profile Content */}
        <div className="px-6 -mt-6 relative z-20 space-y-6">
          
          {/* Stats Cards Section */}
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-white rounded-[24px] shadow-xl shadow-indigo-100/40 p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-gta-blue-500">
                  <Gamepad2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">Last Played Game</p>
                  <p className="text-gray-900 font-bold text-lg">{lastPlayedGameName}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-[24px] shadow-xl shadow-indigo-100/40 p-6 flex flex-col items-center justify-center text-center">
                <Heart className="w-8 h-8 text-pink-500 mb-3" />
                <p className="text-gray-900 font-bold text-2xl">{favorites.length}</p>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Favorite Games</p>
              </div>
              <div className="bg-white rounded-[24px] shadow-xl shadow-indigo-100/40 p-6 flex flex-col items-center justify-center text-center">
                <Eye className="w-8 h-8 text-gta-purple-900 mb-3" />
                <p className="text-gray-900 font-bold text-2xl">{gamesViewed}</p>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Games Viewed</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[24px] shadow-xl shadow-indigo-100/40 p-4 space-y-1">
             <div className="px-4 py-3 flex justify-between items-center text-sm border-b border-gray-50">
               <span className="text-gray-500 font-medium">Age</span>
               <span className="text-gray-900 font-bold">{profile.age || '—'}</span>
             </div>
             <div className="px-4 py-3 flex justify-between items-center text-sm border-b border-gray-50">
               <span className="text-gray-500 font-medium">Country</span>
               <span className="text-gray-900 font-bold">{profile.country || '—'}</span>
             </div>
          </div>

          <button 
             onClick={handleLogout}
             className="w-full bg-red-50 text-red-600 rounded-[24px] p-5 flex items-center justify-center space-x-3 font-bold hover:bg-red-100 transition-colors"
          >
             <LogOut className="w-5 h-5" />
             <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditing && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-white flex flex-col"
          >
            <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
              <button 
                onClick={() => setIsEditing(false)}
                className="p-2 -ml-2 text-gray-500 hover:text-gray-900 transition-colors rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
              <h2 className="font-title text-lg font-bold text-gray-900">Edit Profile</h2>
              <div className="w-10"></div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
              {/* Avatar Selection */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-title text-lg font-bold text-gray-900">Choose Avatar</h3>
                  <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
                    <button 
                      onClick={() => setActiveTab('Modern')}
                      className={cn("px-3 py-1.5 text-xs font-bold rounded-lg transition-colors", activeTab === 'Modern' ? "bg-white text-gta-purple-900 shadow-sm" : "text-gray-500")}
                    >
                      Modern
                    </button>
                    <button 
                      onClick={() => setActiveTab('Gaming')}
                      className={cn("px-3 py-1.5 text-xs font-bold rounded-lg transition-colors", activeTab === 'Gaming' ? "bg-white text-gta-purple-900 shadow-sm" : "text-gray-500")}
                    >
                      Gaming
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {(activeTab === 'Modern' ? DEFAULT_AVATARS : activeTab === 'Gaming' ? GAMING_AVATARS : []).map((url, index) => {
                    const isSelected = selectedAvatar === url;
                    return (
                      <motion.button
                        key={url}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedAvatar(url)}
                        className={cn(
                          "relative aspect-square rounded-full flex items-center justify-center transition-all bg-gray-50 p-2",
                          isSelected 
                            ? "ring-4 ring-gta-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)] scale-[1.05]" 
                            : "hover:bg-gray-100 border border-gray-200"
                        )}
                      >
                        <img 
                          src={url} 
                          alt="avatar" 
                          className="w-full h-full object-cover rounded-full"
                        />
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              className="absolute -bottom-1 -right-1 bg-gta-blue-500 text-white rounded-full p-1 border-2 border-white shadow-lg z-10"
                            >
                              <Check className="w-4 h-4" strokeWidth={3} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    );
                  })}

                  {activeTab === 'Custom' && (
                    <motion.div
                      className="relative aspect-square rounded-full flex items-center justify-center bg-gray-50 p-1 ring-4 ring-gta-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)] scale-[1.05] col-start-2"
                    >
                      <img 
                        src={selectedAvatar} 
                        alt="custom" 
                        className="w-full h-full object-cover rounded-full"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-gta-blue-500 text-white rounded-full p-1 border-2 border-white shadow-lg z-10">
                        <Check className="w-4 h-4" strokeWidth={3} />
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="pt-2">
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-3.5 bg-gray-50 border-2 border-dashed border-gray-300 rounded-[20px] flex items-center justify-center space-x-2 text-gray-600 hover:text-gta-blue-500 hover:border-gta-blue-500 hover:bg-blue-50 transition-all font-medium"
                  >
                    <Upload className="w-5 h-5" />
                    <span>Upload Image</span>
                  </button>
                </div>
              </div>

              {/* User Details Form */}
              <div className="space-y-5">
                <h3 className="font-title text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">User Info</h3>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">Handle *</label>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-[20px] py-3.5 px-5 focus:outline-none focus:ring-2 focus:ring-gta-blue-500 focus:border-transparent font-medium"
                    placeholder="Enter your gaming handle"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-[20px] py-3.5 px-5 focus:outline-none focus:ring-2 focus:ring-gta-blue-500 focus:border-transparent font-medium"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">Age</label>
                    <input
                       type="number"
                       value={age}
                       onChange={(e) => setAge(e.target.value)}
                       className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-[20px] py-3.5 px-5 focus:outline-none focus:ring-2 focus:ring-gta-blue-500 focus:border-transparent font-medium"
                       placeholder="Age (optional)"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">Country</label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-[20px] py-3.5 px-4 focus:outline-none focus:ring-2 focus:ring-gta-blue-500 focus:border-transparent font-medium appearance-none"
                    >
                      <option value="">Select...</option>
                      {COUNTRIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">Bio</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-[20px] py-3.5 px-5 focus:outline-none focus:ring-2 focus:ring-gta-blue-500 focus:border-transparent font-medium resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white to-transparent pt-12 pb-8">
               <motion.button 
                 whileTap={{ scale: 0.95 }}
                 onClick={handleSave}
                 className="w-full py-4 bg-gradient-to-r from-gta-purple-900 to-gta-blue-500 text-white font-bold rounded-full shadow-[0_8px_24px_rgba(59,130,246,0.3)] flex items-center justify-center space-x-2 relative overflow-hidden group"
               >
                 <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                 <Save className="w-5 h-5 relative z-10" />
                 <span className="relative z-10 text-lg">Save Profile</span>
               </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

