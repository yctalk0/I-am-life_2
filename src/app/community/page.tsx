"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const App: React.FC = () => {
// State for community features
const [activeFilter, setActiveFilter] = useState('latest');
const [searchQuery, setSearchQuery] = useState('');
const [showCreatePostModal, setShowCreatePostModal] = useState(false);
const [postContent, setPostContent] = useState('');
const [selectedPostType, setSelectedPostType] = useState('text');
const [showCommentSection, setShowCommentSection] = useState<number | null>(null);
const [commentText, setCommentText] = useState('');
// Current date
const today = new Date();
const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
const formattedDate = today.toLocaleDateString('en-US', options);
// Trending topics
const trendingTopics = [
'#MindfulMornings', '#GratitudePractice', '#SoundHealing',
'#DailyAffirmations', '#SelfLoveJourney', '#MeditationTips'
];
// Community groups
const communityGroups = [
{
id: 1,
name: 'Meditation Practice',
members: 2547,
image: 'https://readdy.ai/api/search-image?query=Group%20of%20diverse%20people%20meditating%20together%20in%20peaceful%20garden%20setting%2C%20morning%20light%20filtering%20through%20trees%2C%20serene%20atmosphere%2C%20mindfulness%20community%20gathering%2C%20zen%20practice%20session%2C%20balanced%20composition%20with%20natural%20elements%2C%20soft%20focus%20background%20with%20meditation%20cushions%20and%20yoga%20mats&width=120&height=80&seq=101&orientation=landscape'
},
{
id: 2,
name: 'Sound Healing',
members: 1832,
image: 'https://readdy.ai/api/search-image?query=Sound%20healing%20session%20with%20crystal%20bowls%20and%20instruments%2C%20people%20relaxing%20on%20yoga%20mats%2C%20warm%20ambient%20lighting%2C%20therapeutic%20sound%20waves%20visualization%2C%20wellness%20community%20gathering%2C%20peaceful%20atmosphere%20with%20incense%20smoke%2C%20balanced%20composition%20showing%20healing%20practice&width=120&height=80&seq=102&orientation=landscape'
},
{
id: 3,
name: 'Daily Affirmations',
members: 3651,
image: 'https://readdy.ai/api/search-image?query=Diverse%20group%20sharing%20affirmations%20in%20bright%20modern%20space%2C%20inspirational%20quotes%20visible%20on%20wall%2C%20supportive%20community%20atmosphere%2C%20people%20writing%20in%20journals%2C%20morning%20sunlight%20through%20windows%2C%20positive%20energy%20visualization%2C%20empowerment%20session&width=120&height=80&seq=103&orientation=landscape'
},
{
id: 4,
name: 'Mindfulness Journey',
members: 2103,
image: 'https://readdy.ai/api/search-image?query=Mindfulness%20walking%20meditation%20in%20nature%20trail%2C%20diverse%20group%20moving%20slowly%20with%20awareness%2C%20forest%20setting%20with%20dappled%20light%2C%20peaceful%20practice%20in%20community%2C%20focus%20on%20present%20moment%2C%20balanced%20composition%20showing%20connection%20with%20environment&width=120&height=80&seq=104&orientation=landscape'
},
{
id: 5,
name: 'Personal Growth',
members: 4215,
image: 'https://readdy.ai/api/search-image?query=Personal%20development%20workshop%20with%20diverse%20participants%20engaged%20in%20group%20activity%2C%20bright%20modern%20space%20with%20inspiration%20boards%2C%20growth%20mindset%20visualization%2C%20supportive%20community%20atmosphere%2C%20people%20sharing%20experiences%2C%20balanced%20composition%20showing%20transformation%20journey&width=120&height=80&seq=105&orientation=landscape'
}
];
// Active members
const activeMembers = [
{ id: 1, name: 'Emma Wilson', streak: 45, avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20woman%20with%20warm%20smile%2C%20short%20brown%20hair%2C%20natural%20makeup%2C%20neutral%20background%2C%20friendly%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=201&orientation=squarish' },
{ id: 2, name: 'Michael Chen', streak: 67, avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20Asian%20man%20with%20glasses%2C%20friendly%20smile%2C%20casual%20business%20attire%2C%20neutral%20background%2C%20authentic%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=202&orientation=squarish' },
{ id: 3, name: 'Sophia Rodriguez', streak: 32, avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20latina%20woman%20with%20long%20dark%20hair%2C%20genuine%20smile%2C%20business%20casual%20outfit%2C%20neutral%20background%2C%20approachable%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=203&orientation=squarish' },
{ id: 4, name: 'David Johnson', streak: 89, avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20Black%20man%20with%20short%20hair%2C%20confident%20smile%2C%20smart%20casual%20attire%2C%20neutral%20background%2C%20friendly%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=204&orientation=squarish' },
{ id: 5, name: 'Aisha Patel', streak: 54, avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20Indian%20woman%20with%20elegant%20style%2C%20warm%20smile%2C%20professional%20attire%2C%20neutral%20background%2C%20approachable%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=205&orientation=squarish' },
{ id: 6, name: 'James Wilson', streak: 41, avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20middle-aged%20man%20with%20salt%20and%20pepper%20hair%2C%20friendly%20smile%2C%20business%20casual%20outfit%2C%20neutral%20background%2C%20authentic%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=206&orientation=squarish' },
];
// Community events
const communityEvents = [
{
id: 1,
title: 'Group Meditation Session',
date: 'June 2, 2025',
time: '7:00 PM - 8:30 PM',
participants: 24,
description: 'Join us for a guided meditation session focused on stress relief and inner peace.',
image: 'https://readdy.ai/api/search-image?query=Group%20meditation%20session%20in%20serene%20studio%20space%2C%20people%20sitting%20in%20circle%20on%20cushions%2C%20soft%20ambient%20lighting%2C%20mindfulness%20practice%20visualization%2C%20community%20wellness%20event%2C%20peaceful%20atmosphere%20with%20subtle%20incense%2C%20balanced%20composition%20showing%20collective%20meditation&width=100&height=100&seq=301&orientation=squarish'
},
{
id: 2,
title: 'Sound Bath Experience',
date: 'June 5, 2025',
time: '6:30 PM - 8:00 PM',
participants: 18,
description: 'Experience the healing vibrations of crystal bowls and gongs in this immersive sound journey.',
image: 'https://readdy.ai/api/search-image?query=Sound%20bath%20healing%20session%20with%20crystal%20bowls%20and%20gongs%2C%20people%20lying%20on%20yoga%20mats%20in%20relaxation%20pose%2C%20warm%20ambient%20lighting%2C%20sound%20wave%20visualization%2C%20wellness%20event%20atmosphere%2C%20peaceful%20setting%20with%20instruments%2C%20balanced%20composition%20showing%20therapeutic%20practice&width=100&height=100&seq=302&orientation=squarish'
},
{
id: 3,
title: 'Affirmation Writing Workshop',
date: 'June 8, 2025',
time: '11:00 AM - 12:30 PM',
participants: 15,
description: 'Learn how to craft powerful personal affirmations that transform your mindset and daily life.',
image: 'https://readdy.ai/api/search-image?query=Affirmation%20writing%20workshop%20with%20diverse%20participants%20at%20tables%20with%20journals%2C%20bright%20creative%20space%2C%20inspiration%20boards%20visible%2C%20personal%20development%20session%2C%20supportive%20community%20atmosphere%2C%20morning%20light%20through%20windows%2C%20balanced%20composition%20showing%20writing%20practice&width=100&height=100&seq=303&orientation=squarish'
}
];
// Community posts
const [communityPosts, setCommunityPosts] = useState([
{
id: 1,
user: {
name: 'Emma Wilson',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20woman%20with%20warm%20smile%2C%20short%20brown%20hair%2C%20natural%20makeup%2C%20neutral%20background%2C%20friendly%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=201&orientation=squarish'
},
content: "Today's affirmation: \"I am exactly where I need to be on my journey.\" This has been helping me through some challenging transitions lately. What affirmations are working for you?",
timestamp: '35 minutes ago',
likes: 24,
comments: 7,
shares: 3,
isLiked: false,
commentsList: [
{
id: 101,
user: {
name: 'Michael Chen',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20Asian%20man%20with%20glasses%2C%20friendly%20smile%2C%20casual%20business%20attire%2C%20neutral%20background%2C%20authentic%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=202&orientation=squarish'
},
content: "I love this! My current favorite is \"I trust the timing of my life.\" It helps me stay patient when things aren't moving as quickly as I'd like.",
timestamp: '28 minutes ago',
likes: 5
},
{
id: 102,
user: {
name: 'Sophia Rodriguez',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20latina%20woman%20with%20long%20dark%20hair%2C%20genuine%20smile%2C%20business%20casual%20outfit%2C%20neutral%20background%2C%20approachable%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=203&orientation=squarish'
},
content: "\"I am worthy of all the good things coming my way\" has been my mantra this month. It's amazing how these simple phrases can shift our perspective!",
timestamp: '15 minutes ago',
likes: 3
}
]
},
{
id: 2,
user: {
name: 'David Johnson',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20Black%20man%20with%20short%20hair%2C%20confident%20smile%2C%20smart%20casual%20attire%2C%20neutral%20background%2C%20friendly%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=204&orientation=squarish'
},
content: "Just completed a 30-day meditation challenge! Started with just 5 minutes a day and worked up to 20 minutes. The difference in my stress levels is incredible. Anyone else want to try the challenge next month?",
image: 'https://readdy.ai/api/search-image?query=Serene%20meditation%20space%20with%20cushion%2C%20candles%20and%20incense%2C%20morning%20light%20streaming%20through%20window%2C%20peaceful%20home%20practice%20area%2C%20mindfulness%20visualization%2C%20personal%20wellness%20corner%2C%20balanced%20composition%20showing%20daily%20practice%20setting&width=350&height=200&seq=401&orientation=landscape',
timestamp: '2 hours ago',
likes: 56,
comments: 12,
shares: 8,
isLiked: true,
commentsList: [
{
id: 201,
user: {
name: 'Aisha Patel',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20Indian%20woman%20with%20elegant%20style%2C%20warm%20smile%2C%20professional%20attire%2C%20neutral%20background%2C%20approachable%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=205&orientation=squarish'
},
content: "That's amazing! I'd love to join the challenge next month. Did you use any specific guided meditations or just silent practice?",
timestamp: '1 hour ago',
likes: 4
}
]
},
{
id: 3,
user: {
name: 'Sophia Rodriguez',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20latina%20woman%20with%20long%20dark%20hair%2C%20genuine%20smile%2C%20business%20casual%20outfit%2C%20neutral%20background%2C%20approachable%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=203&orientation=squarish'
},
content: "Sound healing session last night was transformative! The vibrations from the crystal bowls seemed to release tension I didn't even know I was carrying. Has anyone else experienced sound healing?",
image: 'https://readdy.ai/api/search-image?query=Crystal%20singing%20bowls%20arranged%20for%20sound%20healing%20session%2C%20soft%20ambient%20lighting%20with%20color%20therapy%2C%20therapeutic%20sound%20waves%20visualization%2C%20wellness%20practice%20setting%2C%20peaceful%20atmosphere%20with%20incense%20smoke%2C%20balanced%20composition%20showing%20healing%20instruments&width=350&height=200&seq=402&orientation=landscape',
timestamp: '1 day ago',
likes: 42,
comments: 9,
shares: 5,
isLiked: false,
commentsList: [
{
id: 301,
user: {
name: 'James Wilson',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20middle-aged%20man%20with%20salt%20and%20pepper%20hair%2C%20friendly%20smile%2C%20business%20casual%20outfit%2C%20neutral%20background%2C%20authentic%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=206&orientation=squarish'
},
content: "I've been doing weekly sound baths for about 3 months now. It's the deepest relaxation I've ever experienced. The effects seem to last longer each time too!",
timestamp: '20 hours ago',
likes: 7
},
{
id: 302,
user: {
name: 'Emma Wilson',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20woman%20with%20warm%20smile%2C%20short%20brown%20hair%2C%20natural%20makeup%2C%20neutral%20background%2C%20friendly%20expression%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=201&orientation=squarish'
},
content: "I'm going to my first session next week! Any tips for beginners?",
timestamp: '18 hours ago',
likes: 2
}
]
}
]);
// Handle like post
const handleLikePost = (postId: number) => {
setCommunityPosts(posts =>
posts.map(post => {
if (post.id === postId) {
return {
...post,
likes: post.isLiked ? post.likes - 1 : post.likes + 1,
isLiked: !post.isLiked
};
}
return post;
})
);
};
// Handle add comment
const handleAddComment = (postId: number) => {
if (!commentText.trim()) return;
setCommunityPosts(posts =>
posts.map(post => {
if (post.id === postId) {
const newComment = {
id: Math.floor(Math.random() * 1000),
user: {
name: 'You',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20person%20with%20friendly%20expression%2C%20neutral%20background%2C%20authentic%20smile%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=207&orientation=squarish'
},
content: commentText,
timestamp: 'Just now',
likes: 0
};
return {
...post,
comments: post.comments + 1,
commentsList: [...post.commentsList, newComment]
};
}
return post;
})
);
setCommentText('');
};
// Handle create post
const handleCreatePost = () => {
if (!postContent.trim()) return;
const newPost = {
id: Math.floor(Math.random() * 1000),
user: {
name: 'You',
avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20person%20with%20friendly%20expression%2C%20neutral%20background%2C%20authentic%20smile%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=207&orientation=squarish'
},
content: postContent,
timestamp: 'Just now',
likes: 0,
comments: 0,
shares: 0,
isLiked: false,
commentsList: []
};
setCommunityPosts([newPost, ...communityPosts]);
setPostContent('');
setShowCreatePostModal(false);
};
return (
<div className="relative bg-[#1a2634] min-h-screen pb-16 text-white">
{/* Nav Bar */}
<div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
<div className="flex justify-between items-center px-4 py-3 mt-8">
<div className="flex items-center">
<img
src="https://static.readdy.ai/image/3b4576a0a86501e381c00ab5da4d95eb/4eb904200c389cd06eaf6b77a026f5f0.png"
alt="I am Life Logo"
className="h-8 w-8 mr-2"
/>
<div className="text-lg font-semibold text-white">I am Life</div>
</div>
<div className="relative flex-1 mx-4">
<input
type="text"
placeholder="Search community..."
className="w-full bg-[#2a3844] text-sm text-white placeholder-white/50 rounded-full py-2 px-4 pr-10 border-none focus:ring-2 focus:ring-[#00ffcc]"
value={searchQuery}
onChange={(e) => setSearchQuery(e.target.value)}
/>
<i className="fas fa-search absolute right-3 top-1/2 -translate-y-1/2 text-white/50 text-sm"></i>
</div>
<div className="flex items-center space-x-4">
<button className="text-white hover:text-[#00ffcc] cursor-pointer">
<i className="fas fa-bell text-xl"></i>
</button>
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e" data-readdy="true" className="text-white hover:text-[#00ffcc] cursor-pointer no-underline">
<i className="fas fa-user-circle text-xl"></i>
</a>
</div>
</div>
</div>
{/* Main Content */}
<div className="pt-28 pb-16 px-4">
{/* Date Display */}
<div className="mb-2">
<p className="text-sm text-white/70">{formattedDate}</p>
</div>
{/* Community Header */}
<div className="mb-6">
<h1 className="text-2xl font-bold text-white mb-4">Community</h1>
{/* Trending Topics */}
<div className="mb-4">
<h2 className="text-sm font-medium text-white/70 mb-2">Trending Topics</h2>
<div className="flex overflow-x-auto py-1 hide-scrollbar">
<div className="flex space-x-2">
{trendingTopics.map((topic, index) => (
<button
key={index}
className="px-3 py-1.5 bg-[#2a3844] text-[#00ffcc] rounded-full text-sm whitespace-nowrap cursor-pointer hover:bg-[#2a3844]/80 !rounded-button"
>
{topic}
</button>
))}
</div>
</div>
</div>
{/* Content Filters */}
<div className="bg-[#2a3844] p-1 rounded-lg flex mb-6">
{['Latest', 'Popular', 'Following'].map((filter) => (
<button
key={filter}
onClick={() => setActiveFilter(filter.toLowerCase())}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
activeFilter === filter.toLowerCase()
? 'bg-[#00ffcc] text-[#1a2634] font-medium'
: 'text-white hover:bg-[#1a2634]/50'
}`}
>
{filter}
</button>
))}
</div>
</div>
{/* Community Posts */}
<div className="space-y-6 mb-8">
{communityPosts.map((post) => (
<div key={post.id} className="bg-[#2a3844] rounded-xl overflow-hidden shadow-sm">
{/* Post Header */}
<div className="p-4 flex items-center">
<img src={post.user.avatar} alt={post.user.name} className="w-10 h-10 rounded-full mr-3" />
<div>
<h3 className="text-white font-medium">{post.user.name}</h3>
<p className="text-white/50 text-xs">{post.timestamp}</p>
</div>
<button className="ml-auto text-white/50 hover:text-white cursor-pointer">
<i className="fas fa-ellipsis-h"></i>
</button>
</div>
{/* Post Content */}
<div className="px-4 pb-3">
<p className="text-white/90 mb-3">{post.content}</p>
{post.image && (
<div className="rounded-lg overflow-hidden mb-3">
<img src={post.image} alt="Post content" className="w-full h-auto" />
</div>
)}
</div>
{/* Post Stats */}
<div className="px-4 pb-2 flex justify-between items-center">
<div className="flex items-center text-white/50 text-xs">
<div className="flex items-center mr-4">
<i className="fas fa-heart text-[#00ffcc] mr-1"></i>
<span>{post.likes}</span>
</div>
<div className="flex items-center">
<span>{post.comments} comments</span>
</div>
</div>
<div className="text-white/50 text-xs">
<span>{post.shares} shares</span>
</div>
</div>
{/* Post Actions */}
<div className="border-t border-[#3a4854] grid grid-cols-3 divide-x divide-[#3a4854]">
<button
onClick={() => handleLikePost(post.id)}
className={`py-2.5 flex items-center justify-center cursor-pointer hover:bg-[#1a2634]/30 ${
post.isLiked ? 'text-[#00ffcc]' : 'text-white/70'
} !rounded-button`}
>
<i className={`${post.isLiked ? 'fas' : 'far'} fa-heart mr-2`}></i>
<span>Like</span>
</button>
<button
onClick={() => setShowCommentSection(showCommentSection === post.id ? null : post.id)}
className="py-2.5 flex items-center justify-center text-white/70 cursor-pointer hover:bg-[#1a2634]/30 !rounded-button"
>
<i className="far fa-comment mr-2"></i>
<span>Comment</span>
</button>
<button className="py-2.5 flex items-center justify-center text-white/70 cursor-pointer hover:bg-[#1a2634]/30 !rounded-button">
<i className="far fa-share-square mr-2"></i>
<span>Share</span>
</button>
</div>
{/* Comments Section */}
{showCommentSection === post.id && (
<div className="bg-[#1e2c3a] p-4 space-y-4">
{post.commentsList.map((comment) => (
<div key={comment.id} className="flex">
<img src={comment.user.avatar} alt={comment.user.name} className="w-8 h-8 rounded-full mr-2" />
<div className="flex-1">
<div className="bg-[#2a3844] rounded-lg p-2.5">
<h4 className="text-white text-sm font-medium">{comment.user.name}</h4>
<p className="text-white/80 text-sm">{comment.content}</p>
</div>
<div className="flex items-center mt-1 text-xs text-white/50 space-x-4">
<span>{comment.timestamp}</span>
<button className="hover:text-white cursor-pointer">Like ({comment.likes})</button>
<button className="hover:text-white cursor-pointer">Reply</button>
</div>
</div>
</div>
))}
{/* Add Comment */}
<div className="flex items-center mt-3">
<img
src="https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20person%20with%20friendly%20expression%2C%20neutral%20background%2C%20authentic%20smile%2C%20high%20quality%20portrait%2C%20soft%20lighting%2C%20head%20and%20shoulders%20framing&width=60&height=60&seq=207&orientation=squarish"
alt="Your avatar"
className="w-8 h-8 rounded-full mr-2"
/>
<div className="flex-1 relative">
<input
type="text"
placeholder="Write a comment..."
className="w-full bg-[#2a3844] text-white text-sm placeholder-white/50 rounded-full py-2 px-4 pr-10 border-none focus:ring-2 focus:ring-[#00ffcc]"
value={commentText}
onChange={(e) => setCommentText(e.target.value)}
onKeyPress={(e) => e.key === 'Enter' && handleAddComment(post.id)}
/>
<button
onClick={() => handleAddComment(post.id)}
className="absolute right-2 top-1/2 -translate-y-1/2 text-[#00ffcc] cursor-pointer"
>
<i className="fas fa-paper-plane"></i>
</button>
</div>
</div>
</div>
)}
</div>
))}
</div>
{/* Community Groups */}
<div className="mb-8">
<div className="flex justify-between items-center mb-3">
<h2 className="text-lg font-medium text-white">Community Groups</h2>
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/484481a1-4e02-40bd-a571-fd666946fd62" data-readdy="true" className="text-[#00ffcc] text-sm cursor-pointer no-underline">See All</a>
</div>
<div className="flex overflow-x-auto py-2 hide-scrollbar">
<div className="flex space-x-4">
{communityGroups.map((group) => (
<div key={group.id} className="w-40 flex-shrink-0 bg-[#2a3844] rounded-xl overflow-hidden shadow-sm cursor-pointer hover:bg-[#2a3844]/80">
<div className="h-24 overflow-hidden">
<img src={group.image} alt={group.name} className="w-full h-full object-cover" />
</div>
<div className="p-3">
<h3 className="text-white font-medium text-sm mb-1">{group.name}</h3>
<p className="text-white/50 text-xs">{group.members.toLocaleString()} members</p>
</div>
</div>
))}
</div>
</div>
</div>
{/* Active Members */}
<div className="mb-8">
<h2 className="text-lg font-medium text-white mb-3">Active Members</h2>
<div className="grid grid-cols-3 gap-4">
{activeMembers.map((member) => (
<div key={member.id} className="flex flex-col items-center cursor-pointer">
<div className="relative">
<img src={member.avatar} alt={member.name} className="w-16 h-16 rounded-full" />
<div className="absolute -bottom-1 -right-1 bg-[#00ffcc] text-[#1a2634] text-xs font-medium rounded-full px-1.5 py-0.5">
{member.streak}🔥
</div>
</div>
<p className="text-white text-sm mt-2 text-center">{member.name}</p>
</div>
))}
</div>
</div>
{/* Community Events */}
<div className="mb-8">
<div className="flex justify-between items-center mb-3">
<h2 className="text-lg font-medium text-white">Upcoming Events</h2>
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/f45bfa98-a98e-4c3f-a16e-775079210da8" data-readdy="true" className="text-[#00ffcc] text-sm cursor-pointer no-underline">View Calendar</a>
</div>
<div className="space-y-4">
{communityEvents.map((event) => (
<div key={event.id} className="bg-[#2a3844] rounded-xl overflow-hidden shadow-sm">
<div className="flex p-3">
<img src={event.image} alt={event.title} className="w-16 h-16 rounded-lg mr-3" />
<div className="flex-1">
<h3 className="text-white font-medium text-sm">{event.title}</h3>
<p className="text-white/70 text-xs mb-1">{event.date} • {event.time}</p>
<p className="text-white/50 text-xs">{event.participants} participants</p>
</div>
</div>
<div className="px-3 pb-3">
<p className="text-white/70 text-xs mb-2">{event.description}</p>
<button className="bg-[#00ffcc] text-[#1a2634] text-sm font-medium px-4 py-1.5 rounded-lg cursor-pointer hover:bg-[#00ffcc]/80 !rounded-button">
Join Event
</button>
</div>
</div>
))}
</div>
</div>
{/* Create Post Button (FAB) */}
<button
onClick={() => setShowCreatePostModal(true)}
className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] shadow-lg hover:bg-[#00ffcc]/80 cursor-pointer z-40 !rounded-button"
>
<i className="fas fa-plus text-xl"></i>
</button>
</div>
{/* Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1a2634] border-t border-[#2a3844] px-4 py-2 z-40">
        <div className="flex justify-around items-center">
          <Link href="/" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-home text-xl mb-1"></i>
            <span className="text-xs font-bold">Home</span>
          </Link>
          <Link href="/dashboard" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-chart-bar text-xl mb-1"></i>
            <span className="text-xs font-bold">Dashboard</span>
          </Link>
          <a href="#" className="flex flex-col items-center py-2 text-amber-300 hover:text-amber-300/60 transition-colors duration-200 no-underline">
            <i className="fas fa-crown text-xl mb-1 drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]"></i>
            <span className="text-xs drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]">Premium</span>
          </a>
          <Link href="/journey" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-route text-xl mb-1"></i>
            <span className="text-xs font-bold">Journey</span>
          </Link>
          <a href="#" className="flex flex-col items-center py-2 text-[#00ffcc] hover:text-[#00ffcc]/60 transition-colors duration-200 no-underline">
            <i className="fas fa-users text-xl mb-1"></i>
            <span className="text-xs font-bold">Community</span>
          </a>
        </div>
      </div>
{/* Create Post Modal */}
{showCreatePostModal && (
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-sm overflow-hidden border border-[#2a3844]">
<div className="p-4 border-b border-[#2a3844]">
<div className="flex justify-between items-center mb-2">
<h3 className="text-xl font-medium text-white">Create Post</h3>
<button
onClick={() => setShowCreatePostModal(false)}
className="text-white/60 hover:text-white cursor-pointer"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
</div>
<div className="p-4">
{/* Post Type Selector */}
<div className="bg-[#2a3844] p-1 rounded-lg flex mb-4">
{[
{type: 'text', icon: 'fa-align-left', label: 'Text'},
{type: 'image', icon: 'fa-image', label: 'Image'},
{type: 'affirmation', icon: 'fa-quote-right', label: 'Affirmation'},
{type: 'poll', icon: 'fa-poll', label: 'Poll'}
].map((item) => (
<button
key={item.type}
onClick={() => setSelectedPostType(item.type)}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
selectedPostType === item.type
? 'bg-[#00ffcc] text-[#1a2634] font-medium'
: 'text-white hover:bg-[#1a2634]/50'
}`}
>
<i className={`fas ${item.icon} mr-1`}></i>
<span className="text-sm">{item.label}</span>
</button>
))}
</div>
{/* Post Content */}
<div className="mb-4">
<textarea
className="w-full bg-[#2a3844] border-none rounded-lg p-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffcc] min-h-[120px]"
placeholder="What's on your mind?"
value={postContent}
onChange={(e) => setPostContent(e.target.value)}
></textarea>
</div>
{selectedPostType === 'image' && (
<div className="mb-4 border-2 border-dashed border-[#2a3844] rounded-lg p-4 text-center cursor-pointer hover:border-[#00ffcc]">
<i className="fas fa-cloud-upload-alt text-2xl text-white/60 mb-2"></i>
<p className="text-white/60 text-sm">Click to upload an image</p>
</div>
)}
{/* Add Tags */}
<div className="mb-6">
<div className="flex items-center text-white/70 text-sm mb-2">
<i className="fas fa-hashtag mr-2"></i>
<span>Add tags to your post</span>
</div>
<div className="flex flex-wrap gap-2">
{['Meditation', 'Affirmations', 'SoundHealing', 'Mindfulness'].map((tag) => (
<button key={tag} className="px-3 py-1 bg-[#2a3844] text-white/70 rounded-full text-xs cursor-pointer hover:bg-[#2a3844]/80 !rounded-button">
#{tag}
</button>
))}
<button className="px-3 py-1 bg-[#2a3844] text-[#00ffcc] rounded-full text-xs cursor-pointer hover:bg-[#2a3844]/80 !rounded-button">
+ Add
</button>
</div>
</div>
{/* Action Buttons */}
<div className="flex space-x-3">
<button
onClick={() => setShowCreatePostModal(false)}
className="flex-1 bg-[#2a3844] text-white py-3 rounded-xl font-medium hover:bg-[#2a3844]/80 !rounded-button"
>
Cancel
</button>
<button
onClick={handleCreatePost}
className="flex-1 bg-[#00ffcc] text-[#1a2634] py-3 rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button"
>
Post
</button>
</div>
</div>
</div>
</div>
)}
<style jsx>{`
.hide-scrollbar::-webkit-scrollbar {
display: none;
}
.hide-scrollbar {
-ms-overflow-style: none;
scrollbar-width: none;
}
`}</style>
</div>
);
};
export default App;
