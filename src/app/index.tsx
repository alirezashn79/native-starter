import { Button, ButtonText } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'
import { Text, View } from 'react-native'
import { getPosts } from '../utils/api/services/post'

export default function Index() {
  const { data, isLoading, isError } = getPosts()

  return (
    <View className="flex-1 items-center justify-center ">
      <Text className="text-3xl font-bold">Hello Uniwind!</Text>

      <Text className="mt-3 text-blue-400">It works 🚀</Text>
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button size={'lg'} variant="link">
        Link
      </Button>
      <Text>{isLoading}</Text>
      <Text>{JSON.stringify(data)}</Text>
      <Button onPress={() => toast.error('Be at the area 10 minutes before the event time.')}>
        <ButtonText>Show Toast</ButtonText>
      </Button>
    </View>
  )
}
