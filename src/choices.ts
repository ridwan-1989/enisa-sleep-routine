import dad from './assets/dad.jpg'
import mom from './assets/mom.jpg'
import self from './assets/self.jpg'

export type Choice = {
  id: string
  label: string
  result: string
  color: string
  photo: {
    src: string
    width: number
    height: number
    /** Square area shown on the wheel, in photo pixels. */
    crop: { centerX: number; centerY: number; size: number }
  }
}

export const choices: Choice[] = [
  {
    id: 'mom',
    label: 'Mom',
    result: 'Mom takes you to bed tonight!',
    color: '#ff8fa3',
    photo: { src: mom, width: 582, height: 776, crop: { centerX: 350, centerY: 290, size: 440 } },
  },
  {
    id: 'dad',
    label: 'Dad',
    result: 'Dad takes you to bed tonight!',
    color: '#5cc8c2',
    photo: { src: dad, width: 584, height: 776, crop: { centerX: 300, centerY: 285, size: 290 } },
  },
  {
    id: 'self',
    label: 'By myself',
    result: 'You go to bed by yourself tonight!',
    color: '#b79cf2',
    photo: { src: self, width: 584, height: 776, crop: { centerX: 350, centerY: 220, size: 400 } },
  },
]
