import {
  HomeIcon,
  UserIcon,
  CogIcon,
  ChartBarIcon,
  BellIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon as MailIcon,
  HeartIcon,
  StarIcon,
  TrashIcon,
  PencilIcon,
  CheckIcon,
  XMarkIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  PlusIcon,
  MinusIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  CalendarIcon,
  ClockIcon,
  FolderIcon,
  DocumentIcon,
  PhotoIcon,
  VideoCameraIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  LockClosedIcon,
  LockOpenIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowUpTrayIcon,
  ArrowDownTrayIcon,
  ShareIcon,
  LinkIcon,
  ArrowTopRightOnSquareIcon,
  BookmarkIcon,
  ShoppingCartIcon,
  CreditCardIcon,
  BanknotesIcon,
  WalletIcon,
  CurrencyDollarIcon,
  UsersIcon,
  UserGroupIcon,
  UserCircleIcon,
  IdentificationIcon,
  AdjustmentsHorizontalIcon,
  AdjustmentsVerticalIcon,
  FunnelIcon,
  BarsArrowUpIcon,
  BarsArrowDownIcon,
  Bars3Icon,
  Bars4Icon,
  Squares2X2Icon,
  ListBulletIcon,
  TableCellsIcon,
  ChartPieIcon,
  PresentationChartLineIcon,
  PresentationChartBarIcon,
  GlobeAltIcon,
  CloudIcon,
  SunIcon,
  MoonIcon,
  BoltIcon,
  FireIcon,
  BeakerIcon,
  AcademicCapIcon,
  TrophyIcon,
  GiftIcon,
  SparklesIcon,
  LightBulbIcon,
  QuestionMarkCircleIcon,
  ChatBubbleLeftIcon,
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
} from '@heroicons/react/24/outline';

const Icons = () => {
  const iconGroups = [
    {
      title: 'Navigation',
      icons: [
        { name: 'Home', Icon: HomeIcon },
        { name: 'User', Icon: UserIcon },
        { name: 'Settings', Icon: CogIcon },
        { name: 'Chart', Icon: ChartBarIcon },
        { name: 'Bell', Icon: BellIcon },
        { name: 'Search', Icon: MagnifyingGlassIcon },
      ],
    },
    {
      title: 'Actions',
      icons: [
        { name: 'Mail', Icon: MailIcon },
        { name: 'Heart', Icon: HeartIcon },
        { name: 'Star', Icon: StarIcon },
        { name: 'Trash', Icon: TrashIcon },
        { name: 'Pencil', Icon: PencilIcon },
        { name: 'Check', Icon: CheckIcon },
        { name: 'X', Icon: XMarkIcon },
        { name: 'Plus', Icon: PlusIcon },
        { name: 'Minus', Icon: MinusIcon },
      ],
    },
    {
      title: 'Arrows',
      icons: [
        { name: 'Arrow Left', Icon: ArrowLeftIcon },
        { name: 'Arrow Right', Icon: ArrowRightIcon },
        { name: 'Arrow Up', Icon: ArrowUpIcon },
        { name: 'Arrow Down', Icon: ArrowDownIcon },
      ],
    },
    {
      title: 'Status',
      icons: [
        { name: 'Exclamation', Icon: ExclamationCircleIcon },
        { name: 'Info', Icon: InformationCircleIcon },
        { name: 'Check Circle', Icon: CheckCircleIcon },
        { name: 'X Circle', Icon: XCircleIcon },
      ],
    },
    {
      title: 'Files',
      icons: [
        { name: 'Calendar', Icon: CalendarIcon },
        { name: 'Clock', Icon: ClockIcon },
        { name: 'Folder', Icon: FolderIcon },
        { name: 'Document', Icon: DocumentIcon },
        { name: 'Photo', Icon: PhotoIcon },
        { name: 'Video', Icon: VideoCameraIcon },
      ],
    },
    {
      title: 'Communication',
      icons: [
        { name: 'Phone', Icon: PhoneIcon },
        { name: 'Envelope', Icon: EnvelopeIcon },
        { name: 'Map Pin', Icon: MapPinIcon },
        { name: 'Chat', Icon: ChatBubbleLeftIcon },
        { name: 'Chat Alt', Icon: ChatBubbleLeftRightIcon },
        { name: 'Send', Icon: PaperAirplaneIcon },
      ],
    },
    {
      title: 'Security',
      icons: [
        { name: 'Lock Closed', Icon: LockClosedIcon },
        { name: 'Lock Open', Icon: LockOpenIcon },
        { name: 'Eye', Icon: EyeIcon },
        { name: 'Eye Slash', Icon: EyeSlashIcon },
      ],
    },
    {
      title: 'Data',
      icons: [
        { name: 'Upload', Icon: ArrowUpTrayIcon },
        { name: 'Download', Icon: ArrowDownTrayIcon },
        { name: 'Share', Icon: ShareIcon },
        { name: 'Link', Icon: LinkIcon },
        { name: 'External Link', Icon: ArrowTopRightOnSquareIcon },
        { name: 'Bookmark', Icon: BookmarkIcon },
      ],
    },
    {
      title: 'Commerce',
      icons: [
        { name: 'Shopping Cart', Icon: ShoppingCartIcon },
        { name: 'Credit Card', Icon: CreditCardIcon },
        { name: 'Banknotes', Icon: BanknotesIcon },
        { name: 'Wallet', Icon: WalletIcon },
        { name: 'Currency', Icon: CurrencyDollarIcon },
      ],
    },
    {
      title: 'Users',
      icons: [
        { name: 'Users', Icon: UsersIcon },
        { name: 'User Group', Icon: UserGroupIcon },
        { name: 'User Circle', Icon: UserCircleIcon },
        { name: 'Identification', Icon: IdentificationIcon },
      ],
    },
    {
      title: 'Layout',
      icons: [
        { name: 'Adjustments H', Icon: AdjustmentsHorizontalIcon },
        { name: 'Adjustments V', Icon: AdjustmentsVerticalIcon },
        { name: 'Filter', Icon: FunnelIcon },
        { name: 'Sort Asc', Icon: BarsArrowUpIcon },
        { name: 'Sort Desc', Icon: BarsArrowDownIcon },
        { name: 'Bars 3', Icon: Bars3Icon },
        { name: 'Bars 4', Icon: Bars4Icon },
        { name: 'Grid', Icon: Squares2X2Icon },
        { name: 'List', Icon: ListBulletIcon },
        { name: 'Table', Icon: TableCellsIcon },
      ],
    },
    {
      title: 'Charts',
      icons: [
        { name: 'Pie Chart', Icon: ChartPieIcon },
        { name: 'Presentation Line', Icon: PresentationChartLineIcon },
        { name: 'Presentation Bar', Icon: PresentationChartBarIcon },
      ],
    },
    {
      title: 'Misc',
      icons: [
        { name: 'Globe', Icon: GlobeAltIcon },
        { name: 'Cloud', Icon: CloudIcon },
        { name: 'Sun', Icon: SunIcon },
        { name: 'Moon', Icon: MoonIcon },
        { name: 'Bolt', Icon: BoltIcon },
        { name: 'Fire', Icon: FireIcon },
        { name: 'Beaker', Icon: BeakerIcon },
        { name: 'Academic Cap', Icon: AcademicCapIcon },
        { name: 'Trophy', Icon: TrophyIcon },
        { name: 'Gift', Icon: GiftIcon },
        { name: 'Sparkles', Icon: SparklesIcon },
        { name: 'Light Bulb', Icon: LightBulbIcon },
        { name: 'Question', Icon: QuestionMarkCircleIcon },
      ],
    },
  ];

  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-6">Icons</h3>
        <p className="text-gray-600 mb-6">
          This dashboard uses Heroicons - a set of free MIT-licensed high-quality SVG icons.
        </p>
        
        <div className="space-y-8">
          {iconGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">{group.title}</h4>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-4">
                {group.icons.map(({ name, Icon }) => (
                  <div key={name} className="flex flex-col items-center text-center">
                    <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <Icon className="w-6 h-6 text-gray-600" />
                    </div>
                    <span className="text-xs text-gray-500 mt-1">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Icons;
