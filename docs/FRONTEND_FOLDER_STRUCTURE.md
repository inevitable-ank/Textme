# Frontend Folder Structure Documentation

## 📁 Project Structure Overview

This document describes the recommended folder structure for the Anonymous Local Chat React Native application. The structure follows best practices for React Native/Expo projects with clear separation of concerns, scalability, and maintainability.

```
appv1/
├── app/                          # Expo Router file-based routing
├── components/                   # Reusable UI components
├── screens/                      # Screen components (if not using app router)
├── navigation/                   # Navigation configuration
├── services/                     # API services and external integrations
├── hooks/                        # Custom React hooks
├── context/                      # React Context providers
├── utils/                        # Utility functions and helpers
├── constants/                    # App constants and configuration
├── types/                        # TypeScript type definitions
├── store/                        # State management (if using Redux/Zustand)
├── assets/                       # Static assets (images, fonts, etc.)
├── config/                       # Configuration files
├── __tests__/                    # Test files
└── docs/                         # Documentation
```

---

## 📂 Detailed Folder Structure

### `/app` - Expo Router Pages
**Purpose:** File-based routing system using Expo Router. Each file represents a route.

```
app/
├── _layout.tsx                   # Root layout with providers
├── (auth)/                       # Auth group (login, register)
│   ├── _layout.tsx
│   ├── login.tsx
│   └── register.tsx
├── (tabs)/                       # Tab navigation group
│   ├── _layout.tsx              # Tab navigator configuration
│   ├── index.tsx                # Home/Feed screen
│   ├── explore.tsx              # Explore nearby posts
│   ├── post/[id].tsx            # Individual post detail
│   └── profile.tsx               # User profile/settings
├── (modals)/                     # Modal screens
│   ├── _layout.tsx
│   ├── create-post.tsx          # Create new post modal
│   ├── report.tsx               # Report content modal
│   └── settings.tsx             # Settings modal
├── chat/                         # Chat-related screens
│   ├── _layout.tsx
│   ├── index.tsx                # Chat list
│   └── [roomId].tsx             # Individual chat room
└── +not-found.tsx               # 404 screen
```

**Key Files:**
- `_layout.tsx`: Defines layout, navigation structure, and providers
- `(tabs)/`: Tab navigation screens
- `(auth)/`: Authentication flow screens
- `(modals)/`: Modal presentations
- Dynamic routes: `[id].tsx`, `[roomId].tsx` for parameterized routes

---

### `/components` - Reusable UI Components
**Purpose:** Shared, reusable UI components used across the app.

```
components/
├── ui/                          # Base UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   ├── Modal.tsx
│   ├── Avatar.tsx
│   ├── Badge.tsx
│   ├── LoadingSpinner.tsx
│   ├── EmptyState.tsx
│   ├── ErrorBoundary.tsx
│   └── icon-symbol.tsx
├── chat/                        # Chat-specific components
│   ├── MessageBubble.tsx
│   ├── MessageList.tsx
│   ├── ChatInput.tsx
│   └── TypingIndicator.tsx
├── post/                        # Post-related components
│   ├── PostCard.tsx
│   ├── PostList.tsx
│   ├── PostActions.tsx
│   ├── PostHeader.tsx
│   └── CreatePostForm.tsx
├── location/                    # Location-related components
│   ├── LocationPicker.tsx
│   ├── LocationBadge.tsx
│   └── RadiusSelector.tsx
├── moderation/                  # Moderation components
│   ├── ReportButton.tsx
│   ├── ReportModal.tsx
│   └── ContentWarning.tsx
├── layout/                      # Layout components
│   ├── Header.tsx
│   ├── TabBar.tsx
│   ├── SafeAreaView.tsx
│   └── Container.tsx
└── themed/                      # Theme-aware components
    ├── ThemedText.tsx
    ├── ThemedView.tsx
    └── ThemedButton.tsx
```

**Component Organization:**
- Group by feature/domain (chat, post, location)
- Base UI components in `/ui`
- Feature-specific components in their own folders
- Theme-aware components for dark mode support

---

### `/screens` - Screen Components (Alternative)
**Purpose:** If not using Expo Router exclusively, screen components go here.

```
screens/
├── HomeScreen.tsx
├── ExploreScreen.tsx
├── PostDetailScreen.tsx
├── CreatePostScreen.tsx
├── ChatScreen.tsx
├── ProfileScreen.tsx
└── SettingsScreen.tsx
```

---

### `/services` - API Services & External Integrations
**Purpose:** All external API calls, WebSocket connections, and third-party integrations.

```
services/
├── api/                         # REST API services
│   ├── client.ts               # Axios instance configuration
│   ├── auth.ts                 # Authentication endpoints
│   ├── posts.ts                # Post-related endpoints
│   ├── chat.ts                 # Chat endpoints
│   ├── moderation.ts           # Moderation endpoints
│   └── user.ts                 # User endpoints
├── websocket/                   # WebSocket services
│   ├── socket.ts               # Socket.io client setup
│   ├── events.ts               # Socket event handlers
│   └── rooms.ts                # Room/channel management
├── location/                    # Location services
│   ├── geolocation.ts          # GPS location handling
│   ├── geofencing.ts           # Geofencing logic
│   └── locationUtils.ts        # Location calculations
├── storage/                     # Local storage services
│   ├── secureStore.ts          # Secure storage (tokens)
│   ├── asyncStorage.ts         # AsyncStorage wrapper
│   └── cache.ts                # Caching utilities
├── notifications/               # Push notification service
│   └── pushNotifications.ts
└── moderation/                  # Content moderation services
    ├── contentFilter.ts        # Content filtering logic
    └── reportService.ts        # Reporting service
```

---

### `/hooks` - Custom React Hooks
**Purpose:** Reusable logic and state management hooks.

```
hooks/
├── useAuth.ts                   # Authentication state
├── useLocation.ts               # Location tracking
├── useSocket.ts                 # WebSocket connection
├── usePosts.ts                  # Posts data fetching
├── useChat.ts                   # Chat functionality
├── useModeration.ts             # Moderation actions
├── useTheme.ts                  # Theme management
├── useColorScheme.ts            # Color scheme detection
├── useDebounce.ts               # Debounce utility
├── useInfiniteScroll.ts         # Infinite scroll logic
├── usePermissions.ts            # Permission handling
└── useNotifications.ts          # Notification handling
```

---

### `/context` - React Context Providers
**Purpose:** Global state management using React Context API.

```
context/
├── AuthContext.tsx              # Authentication state
├── LocationContext.tsx          # Location state
├── ThemeContext.tsx             # Theme state
├── SocketContext.tsx            # WebSocket connection
├── ModerationContext.tsx        # Moderation state
└── AppProvider.tsx              # Combined providers wrapper
```

---

### `/utils` - Utility Functions
**Purpose:** Helper functions, formatters, validators, and pure utility functions.

```
utils/
├── formatters/
│   ├── dateFormatter.ts         # Date/time formatting
│   ├── distanceFormatter.ts     # Distance formatting
│   └── textFormatter.ts         # Text utilities
├── validators/
│   ├── inputValidators.ts       # Form validation
│   └── contentValidators.ts     # Content validation
├── helpers/
│   ├── arrayHelpers.ts          # Array utilities
│   ├── objectHelpers.ts         # Object utilities
│   └── stringHelpers.ts         # String utilities
├── calculations/
│   ├── distance.ts              # Distance calculations
│   └── location.ts              # Location math
└── constants.ts                 # Utility constants
```

---

### `/constants` - App Constants
**Purpose:** Application-wide constants, configuration values, and enums.

```
constants/
├── theme.ts                     # Theme colors, spacing
├── config.ts                    # App configuration
├── api.ts                       # API endpoints, base URLs
├── routes.ts                    # Route names/paths
├── messages.ts                  # Error/success messages
├── validation.ts                # Validation rules
└── moderation.ts                # Moderation rules/thresholds
```

---

### `/types` - TypeScript Type Definitions
**Purpose:** TypeScript interfaces, types, and enums.

```
types/
├── api.ts                       # API request/response types
├── user.ts                      # User-related types
├── post.ts                      # Post-related types
├── chat.ts                      # Chat-related types
├── location.ts                  # Location types
├── moderation.ts                # Moderation types
├── navigation.ts                # Navigation types
└── index.ts                     # Re-export all types
```

**Example Structure:**
```typescript
// types/post.ts
export interface Post {
  id: string;
  content: string;
  location: Location;
  timestamp: Date;
  upvotes: number;
  downvotes: number;
  reports: number;
}

export interface CreatePostRequest {
  content: string;
  location: Location;
}
```

---

### `/store` - State Management (Optional)
**Purpose:** If using Redux, Zustand, or other state management libraries.

```
store/
├── slices/                      # Redux slices (if using Redux Toolkit)
│   ├── authSlice.ts
│   ├── postsSlice.ts
│   └── locationSlice.ts
├── actions/                     # Action creators
├── reducers/                    # Reducers (if not using slices)
└── store.ts                     # Store configuration
```

**Alternative (Zustand):**
```
store/
├── authStore.ts
├── postsStore.ts
├── locationStore.ts
└── index.ts
```

---

### `/assets` - Static Assets
**Purpose:** Images, fonts, icons, and other static files.

```
assets/
├── images/
│   ├── icons/
│   ├── illustrations/
│   ├── logos/
│   └── placeholders/
├── fonts/
│   ├── CustomFont-Regular.ttf
│   └── CustomFont-Bold.ttf
└── animations/                  # Lottie animations (if used)
    └── loading.json
```

---

### `/config` - Configuration Files
**Purpose:** Environment-specific configuration and setup files.

```
config/
├── env.ts                       # Environment variables
├── api.config.ts                # API configuration
├── socket.config.ts            # WebSocket configuration
└── app.config.ts               # App-wide configuration
```

---

### `/__tests__` - Test Files
**Purpose:** Unit tests, integration tests, and test utilities.

```
__tests__/
├── components/
│   ├── Button.test.tsx
│   └── PostCard.test.tsx
├── hooks/
│   ├── useAuth.test.ts
│   └── useLocation.test.ts
├── utils/
│   └── formatters.test.ts
├── services/
│   └── api.test.ts
└── setup.ts                     # Test setup/configuration
```

---

### `/docs` - Documentation
**Purpose:** Project documentation, guides, and references.

```
docs/
├── APP_DESCRIPTION_AND_TECH_STACK.md
├── FRONTEND_FOLDER_STRUCTURE.md
├── API_DOCUMENTATION.md
├── CONTRIBUTING.md
└── DEPLOYMENT.md
```

---

## 📋 File Naming Conventions

### Components
- **PascalCase** for component files: `PostCard.tsx`, `MessageBubble.tsx`
- **PascalCase** for component names: `export const PostCard = () => {}`

### Hooks
- **camelCase** with `use` prefix: `useAuth.ts`, `useLocation.ts`
- **PascalCase** for hook names: `export const useAuth = () => {}`

### Utilities
- **camelCase**: `dateFormatter.ts`, `inputValidators.ts`
- **camelCase** for function exports: `export const formatDate = () => {}`

### Types
- **camelCase**: `post.ts`, `user.ts`
- **PascalCase** for type/interface names: `export interface Post {}`

### Constants
- **UPPER_SNAKE_CASE** for constant values: `export const MAX_POST_LENGTH = 500`
- **camelCase** for constant objects: `export const Colors = {}`

---

## 🔄 Data Flow Architecture

```
User Interaction
    ↓
Screen Component
    ↓
Custom Hook (usePosts, useChat, etc.)
    ↓
Service Layer (api/, websocket/)
    ↓
Backend API / WebSocket Server
    ↓
Response → Hook → Context/Store → Component Update
```

---

## 📦 Import Organization

### Recommended Import Order:
1. React and React Native imports
2. Third-party library imports
3. Expo imports
4. Internal imports (components, hooks, services, etc.)
5. Type imports
6. Relative imports

### Example:
```typescript
// React & React Native
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// Third-party
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';

// Expo
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';

// Internal - Components
import { PostCard } from '@/components/post/PostCard';
import { Button } from '@/components/ui/Button';

// Internal - Hooks
import { useAuth } from '@/hooks/useAuth';
import { useLocation } from '@/hooks/useLocation';

// Internal - Services
import { postService } from '@/services/api/posts';

// Internal - Utils
import { formatDate } from '@/utils/formatters/dateFormatter';

// Types
import type { Post } from '@/types/post';
```

---

## 🎯 Best Practices

1. **Single Responsibility**: Each file should have one clear purpose
2. **Co-location**: Keep related files close together (e.g., component + styles + tests)
3. **Barrel Exports**: Use `index.ts` files for cleaner imports
4. **Absolute Imports**: Use path aliases (`@/components`) instead of relative paths
5. **Type Safety**: Use TypeScript for all files
6. **Consistent Naming**: Follow established naming conventions
7. **Documentation**: Add JSDoc comments for complex functions/components
8. **Separation of Concerns**: Keep business logic separate from UI components

---

## 🔧 Path Aliases Configuration

In `tsconfig.json`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"],
      "@/components/*": ["./components/*"],
      "@/hooks/*": ["./hooks/*"],
      "@/services/*": ["./services/*"],
      "@/utils/*": ["./utils/*"],
      "@/types/*": ["./types/*"],
      "@/constants/*": ["./constants/*"]
    }
  }
}
```

---

## 📝 Example Component Structure

```
components/post/PostCard/
├── PostCard.tsx                 # Main component
├── PostCard.styles.ts           # Styles (if not using NativeWind)
├── PostCard.test.tsx            # Tests
├── PostCard.types.ts            # Component-specific types
└── index.ts                     # Barrel export
```

This structure provides a solid foundation for building a scalable, maintainable React Native application.

