import { Category } from './types';

export const CATEGORIES = [
  { id: 'all', label: '推荐' },
  { id: Category.OUTDOOR, label: '户外' },
  { id: Category.FOOD, label: '美食' },
  { id: Category.SPORTS, label: '运动' },
  { id: Category.ENTERTAINMENT, label: '娱乐' },
  { id: Category.STUDY, label: '学习' },
  { id: Category.TRAVEL, label: '旅行' },
];

export const MOCK_CITIES = ['上海', '北京', '深圳', '广州', '杭州', '成都', '武汉', '南京'];

// Mock initial posts to populate the feed
export const INITIAL_POSTS = [
  {
    id: '1',
    userId: 'u1',
    userName: '户外小能手',
    userAvatar: 'https://picsum.photos/100/100?random=1',
    title: '周末佘山徒步，来个搭子！',
    content: '这就出发，主要是不想一个人走，有的滴滴。',
    images: ['https://picsum.photos/400/600?random=10'],
    tags: ['徒步', '爬山', '周末去哪儿'],
    likes: 124,
    city: '上海',
    category: Category.OUTDOOR,
    createdAt: Date.now()
  },
  {
    id: '2',
    userId: 'u2',
    userName: '吃货阿强',
    userAvatar: 'https://picsum.photos/100/100?random=2',
    title: '静安寺附近日料自助，缺1人',
    content: '双人套餐买多了，来个能吃的，AA！',
    images: ['https://picsum.photos/400/300?random=11'],
    tags: ['日料', '探店', '饭搭子'],
    likes: 45,
    city: '上海',
    category: Category.FOOD,
    createdAt: Date.now() - 100000
  },
  {
    id: '3',
    userId: 'u3',
    userName: 'CityWalk_Master',
    userAvatar: 'https://picsum.photos/100/100?random=3',
    title: '街头摄影搭子，互拍',
    content: '喜欢扫街，寻找审美在线的小伙伴一起互拍。',
    images: ['https://picsum.photos/400/500?random=12'],
    tags: ['摄影', '街拍', 'OOTD'],
    likes: 892,
    city: '北京',
    category: Category.OUTDOOR,
    createdAt: Date.now() - 200000
  },
  {
    id: '4',
    userId: 'u4',
    userName: '羽球王子',
    userAvatar: 'https://picsum.photos/100/100?random=4',
    title: '周五晚羽毛球，中级水平',
    content: '缺一个男双搭子，要有一定基础。',
    images: [], // Should trigger auto-generated image
    tags: ['羽毛球', '运动'],
    likes: 12,
    city: '深圳',
    category: Category.SPORTS,
    createdAt: Date.now() - 300000
  }
];
