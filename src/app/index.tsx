import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
} from '@/components/ui/bottom-sheet'
import { Button, ButtonText } from '@/components/ui/button'
import {
  Select,
  SelectContentSheet,
  SelectContentSheetBody,
  SelectContentSheetConfirm,
  SelectContentSheetFooter,
  SelectContentSheetHeader,
  SelectContentSheetTitle,
  SelectInput,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select'
import { toast } from '@/components/ui/toast'
import { Text, View } from 'react-native'

export default function Index() {
  //   const { data, isLoading, isError } = getPosts()
  const OPTIONS = [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Option 3', value: '3' },
  ]

  return (
    <View className="flex-1 items-center justify-center ">
      <Select options={OPTIONS} placeholder="Select...">
        <SelectTrigger asChild>
          <SelectInput />
        </SelectTrigger>
        <SelectContentSheet>
          <SelectContentSheetHeader>
            <SelectContentSheetTitle>Select a value</SelectContentSheetTitle>
          </SelectContentSheetHeader>
          <SelectContentSheetBody>
            {OPTIONS.map((option) => (
              <SelectItem key={option.value} label={option.label} value={option.value} />
            ))}
          </SelectContentSheetBody>
          <SelectContentSheetFooter>
            <SelectContentSheetConfirm asChild>
              <Button>Confirm</Button>
            </SelectContentSheetConfirm>
          </SelectContentSheetFooter>
        </SelectContentSheet>
      </Select>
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
      {/* <Text>{isLoading}</Text> */}
      <Button onPress={() => toast.error('Be at the area 10 minutes before the event time.')}>
        <ButtonText>Show Toast</ButtonText>
      </Button>
      <BottomSheet>
        <BottomSheetTrigger asChild>
          <Button>
            <ButtonText>Open</ButtonText>
          </Button>
        </BottomSheetTrigger>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>Bottom Sheet Title</BottomSheetTitle>
          </BottomSheetHeader>
          <BottomSheetBody>
            <Text className="text-foreground">Bottom Sheet Body</Text>
          </BottomSheetBody>
          <BottomSheetFooter>
            <BottomSheetClose asChild>
              <Button>
                <ButtonText>Close</ButtonText>
              </Button>
            </BottomSheetClose>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>
    </View>
  )
}
