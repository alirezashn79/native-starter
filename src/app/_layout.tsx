import { Toaster } from '@/components/ui/toast'
import '../global.css'

import { Stack } from 'expo-router'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import ReactQueryProvider from '../utils/providers/query-provider'

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ReactQueryProvider>
          <Stack
            screenOptions={{
              headerShown: false,
            }}
          />
          <Toaster />
        </ReactQueryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
