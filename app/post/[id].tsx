import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function PostDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [upvotes, setUpvotes] = useState(45);
  const [downvotes, setDownvotes] = useState(2);

  // Mock post data - in real app, fetch based on id
  const post = {
    id: id as string,
    content: 'Best sunset spot in the city! The view from the hill is absolutely stunning 🌅',
    distance: '0.3 km',
    time: '5m ago',
    upvotes: 45,
    downvotes: 2,
    comments: 12,
    category: 'Nature',
  };

  // Mock comments data
  const comments = [
    {
      id: '1',
      content: 'I was there yesterday! The view is even better at sunset. Highly recommend bringing a blanket!',
      time: '2m ago',
      upvotes: 8,
      downvotes: 0,
    },
    {
      id: '2',
      content: 'How do I get there? Is there parking nearby?',
      time: '10m ago',
      upvotes: 3,
      downvotes: 0,
    },
    {
      id: '3',
      content: 'Been there multiple times. Best spot for photography 📸',
      time: '15m ago',
      upvotes: 5,
      downvotes: 1,
    },
    {
      id: '4',
      content: 'Thanks for sharing! Will check it out this weekend.',
      time: '20m ago',
      upvotes: 2,
      downvotes: 0,
    },
  ];

  const handleLike = () => {
    if (isLiked) {
      setUpvotes(upvotes - 1);
      setIsLiked(false);
    } else {
      if (isDisliked) {
        setDownvotes(downvotes - 1);
        setIsDisliked(false);
      }
      setUpvotes(upvotes + 1);
      setIsLiked(true);
    }
  };

  const handleDislike = () => {
    if (isDisliked) {
      setDownvotes(downvotes - 1);
      setIsDisliked(false);
    } else {
      if (isLiked) {
        setUpvotes(upvotes - 1);
        setIsLiked(false);
      }
      setDownvotes(downvotes + 1);
      setIsDisliked(true);
    }
  };

  const handleCommentSubmit = () => {
    if (commentText.trim()) {
      // In real app, submit comment to API
      setCommentText('');
    }
  };

  const backgroundColor = colorScheme === 'dark' ? '#111827' : '#f9fafb';
  
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor }} className="flex-1">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, backgroundColor }}
      >
        {/* Header */}
        <View className="bg-white dark:bg-gray-800 px-4 py-3 shadow-sm border-b border-gray-100 dark:border-gray-700">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => router.back()}
              className="mr-4"
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={24} color="#6366f1" />
            </TouchableOpacity>
            <View className="flex-1">
              <Text className="text-lg font-bold text-gray-900 dark:text-white">
                Post Details
              </Text>
            </View>
            <TouchableOpacity activeOpacity={0.7}>
              <MaterialCommunityIcons name="dots-vertical" size={24} color="#9ca3af" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          {/* Post Content */}
          <View className="bg-white dark:bg-gray-800 mx-4 mt-4 rounded-3xl p-5 shadow-lg border border-gray-100/50 dark:border-gray-700/50" style={styles.cardShadow}>
            {/* Category Badge */}
            <View className="flex-row items-center mb-3">
              <View className="bg-indigo-100 dark:bg-indigo-900/30 px-3 py-1 rounded-full">
                <Text className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {post.category}
                </Text>
              </View>
            </View>

            {/* Post Content */}
            <Text className="text-gray-900 dark:text-white text-lg leading-7 mb-4 font-normal">
              {post.content}
            </Text>

            {/* Post Meta */}
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center">
                <View className="bg-purple-50 dark:bg-purple-900/30 px-3 py-1.5 rounded-full flex-row items-center mr-3">
                  <MaterialCommunityIcons name="map-marker-radius" size={14} color="#a855f7" />
                  <Text className="text-xs font-semibold text-purple-600 dark:text-purple-400 ml-1">
                    {post.distance}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="time-outline" size={14} color="#9ca3af" />
                  <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1 font-medium">
                    {post.time}
                  </Text>
                </View>
              </View>
            </View>

            {/* Actions */}
            <View className="flex-row items-center justify-around pt-4 border-t border-gray-100 dark:border-gray-700">
              <TouchableOpacity
                className="flex-row items-center"
                onPress={handleLike}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name={isLiked ? "heart" : "heart-outline"}
                  size={24}
                  color={isLiked ? "#ec4899" : "#9ca3af"}
                  style={{ marginRight: 8 }}
                />
                <Text className={`text-base font-bold ${isLiked ? 'text-pink-600 dark:text-pink-400' : 'text-gray-600 dark:text-gray-400'}`}>
                  {upvotes}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-row items-center"
                onPress={handleDislike}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name={isDisliked ? "thumb-down" : "thumb-down-outline"}
                  size={24}
                  color={isDisliked ? "#6366f1" : "#9ca3af"}
                  style={{ marginRight: 8 }}
                />
                <Text className={`text-base font-bold ${isDisliked ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-600 dark:text-gray-400'}`}>
                  {downvotes}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity className="flex-row items-center justify-center" activeOpacity={0.7}>
                <MaterialCommunityIcons name="repeat-variant" size={24} color="#14b8a6" />
              </TouchableOpacity>

              <TouchableOpacity className="flex-row items-center justify-center" activeOpacity={0.7}>
                <MaterialCommunityIcons name="share-variant" size={24} color="#f59e0b" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Comments Section */}
          <View className="px-4 mt-6">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-xl font-bold text-gray-900 dark:text-white">
                Comments ({comments.length})
              </Text>
            </View>

            {comments.map((comment, index) => (
              <View
                key={comment.id}
                className={`bg-white dark:bg-gray-800 rounded-2xl p-4 mb-3 shadow-sm border border-gray-100/50 dark:border-gray-700/50 ${index === comments.length - 1 ? 'mb-6' : ''}`}
              >
                <Text className="text-gray-900 dark:text-white text-base leading-6 mb-3 font-normal">
                  {comment.content}
                </Text>
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <Ionicons name="time-outline" size={12} color="#9ca3af" />
                    <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1 font-medium">
                      {comment.time}
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-4">
                    <TouchableOpacity className="flex-row items-center" activeOpacity={0.7}>
                      <MaterialCommunityIcons name="heart-outline" size={16} color="#9ca3af" />
                      <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1 font-medium">
                        {comment.upvotes}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-row items-center" activeOpacity={0.7}>
                      <MaterialCommunityIcons name="thumb-down-outline" size={16} color="#9ca3af" />
                      <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1 font-medium">
                        {comment.downvotes}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Comment Input */}
        <View className="bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 px-4 py-3">
          <View className="flex-row items-center">
            <View className="flex-1 flex-row items-center bg-gray-100 dark:bg-gray-700 rounded-2xl px-4 py-2 mr-3">
              <TextInput
                placeholder="Write a comment..."
                placeholderTextColor="#9ca3af"
                value={commentText}
                onChangeText={setCommentText}
                className="flex-1 text-gray-900 dark:text-white text-base"
                multiline
                maxLength={500}
              />
            </View>
            <TouchableOpacity
              onPress={handleCommentSubmit}
              activeOpacity={0.7}
              disabled={!commentText.trim()}
            >
              <LinearGradient
                colors={commentText.trim() ? ['#8b5cf6', '#6366f1'] : ['#d1d5db', '#9ca3af']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.sendButton}
              >
                <Ionicons
                  name="send"
                  size={20}
                  color="#ffffff"
                />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cardShadow: {
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

