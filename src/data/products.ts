export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  applications: string[];
  imageUrl: string;
  priceRange: string;
  isFeatured: boolean;
}

export const products: Product[] = [
  {
    id: "ssc-001",
    name: "智能软启动柜",
    category: "软启动柜",
    description: "新一代智能软启动柜，采用微处理器控制技术，实现电机平滑启动，降低启动电流，保护电机和设备安全运行。",
    features: [
      "采用进口可控硅模块，性能稳定可靠",
      "内置智能保护功能，包括过流、过载、缺相、过压、欠压等保护",
      "人机界面友好，支持参数设定和运行状态监控",
      "可实现远程控制和数据通讯，支持Modbus协议",
      "结构紧凑，安装维护方便"
    ],
    specifications: {
      "额定电压": "380V/660V/1140V",
      "额定电流": "50A-800A",
      "控制方式": "电压斜坡、电流限制",
      "启动时间": "1-30秒可调",
      "工作制": "连续工作制",
      "防护等级": "IP54/IP65",
      "环境温度": "-20℃~+50℃"
    },
    applications: [
      "水泵、风机、压缩机等泵类负载",
      "传送带、搅拌机等机械负载",
      "矿山、冶金、化工、水处理等行业",
      "需要频繁启动的场合"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=industrial%20electric%20control%20cabinet%20with%20digital%20display%20and%20buttons%20in%20factory%20setting&sign=79293a04c1a59a4303d04e875331fe75",
    priceRange: "¥8,000 - ¥35,000",
    isFeatured: true
  },
  {
    id: "ss-002",
    name: "高性能软启动器",
    category: "软启动器",
    description: "紧凑型高性能软启动器，专为各种三相异步电动机设计，提供平滑无级的启动和停止控制，延长电机使用寿命。",
    features: [
      "采用先进的微处理器控制技术",
      "内置多种保护功能，确保电机安全运行",
      "体积小巧，安装方式灵活",
      "支持多种启动模式：电压斜坡、电流限制、突跳启动",
      "可选配通讯模块，实现远程监控"
    ],
    specifications: {
      "额定电压": "380V/660V",
      "额定电流": "15A-400A",
      "功率范围": "7.5kW-200kW",
      "控制方式": "电压斜坡、电流限制",
      "启动时间": "1-30秒可调",
      "防护等级": "IP20 (DIN导轨安装)",
      "环境温度": "-10℃~+50℃"
    },
    applications: [
      "各种工业泵类、风机",
      "压缩机、传送带",
      "注塑机、挤出机",
      "中央空调系统",
      "水处理设备"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=industrial%20soft%20starter%20device%20with%20digital%20interface&sign=3d012eaede5e13177762e4b45f4fb6f9",
    priceRange: "¥2,500 - ¥15,000",
    isFeatured: true
  },
  {
    id: "asc-003",
    name: "自耦减压启动柜",
    category: "自耦启动柜",
    description: "自耦减压启动柜适用于三相异步电动机的降压启动，降低启动电流，减少对电网的冲击，是传统而可靠的启动方式。",
    features: [
      "采用优质自耦变压器，效率高，损耗小",
      "配置完善的保护系统，确保设备安全",
      "操作简单，维护方便",
      "机械联锁装置，防止误操作",
      "可手动或自动控制"
    ],
    specifications: {
      "额定电压": "380V",
      "额定电流": "50A-630A",
      "功率范围": "15kW-315kW",
      "启动方式": "Y-Δ降压启动",
      "启动时间": "0-30秒可调",
      "防护等级": "IP40/IP54",
      "环境温度": "-10℃~+40℃"
    },
    applications: [
      "水泵、风机、压缩机",
      "破碎机、球磨机",
      "冶金、矿山、建材行业",
      "大型机械设备"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=industrial%20autotransformer%20starter%20cabinet%20with%20switches%20and%20indicators&sign=6dc627f86d913f4ee12b01a89375a029",
    priceRange: "¥5,000 - ¥28,000",
    isFeatured: true
  },
  {
    id: "vfd-004",
    name: "矢量控制变频器",
    category: "变频器",
    description: "高性能矢量控制变频器，采用先进的控制算法，实现高精度速度和转矩控制，广泛应用于各种调速系统。",
    features: [
      "矢量控制技术，低速高转矩输出",
      "宽电压范围设计，适应电网波动",
      "内置PLC功能，可实现简单逻辑控制",
      "多种通讯接口，便于系统集成",
      "完善的保护功能，确保设备安全运行"
    ],
    specifications: {
      "额定电压": "220V/380V/660V",
      "功率范围": "0.75kW-630kW",
      "控制方式": "V/F控制、矢量控制",
      "调速范围": "1:1000 (矢量控制)",
      "过载能力": "150%额定电流60秒",
      "防护等级": "IP20/IP54",
      "环境温度": "-10℃~+40℃"
    },
    applications: [
      "风机、水泵节能改造",
      "传送带、电梯、起重设备",
      "机床、印刷机械、包装机械",
      "中央空调系统",
      "纺织、印染、造纸设备"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=industrial%20frequency%20converter%20with%20digital%20display%20and%20control%20panel&sign=f46059404066ab75e65d58ff44ed6dd4",
    priceRange: "¥3,800 - ¥85,000",
    isFeatured: true
  },
  {
    id: "mssc-005",
    name: "矿用隔爆型软启动柜",
    category: "矿用软启动柜",
    description: "矿用隔爆型软启动柜专为煤矿井下环境设计，符合煤矿安全标准，用于控制和保护矿用电机设备的启动和运行。",
    features: [
      "隔爆结构设计，符合煤矿安全标准",
      "适应恶劣环境，防尘、防水、防腐蚀",
      "完善的保护功能，确保井下安全运行",
      "远程控制功能，提高操作安全性",
      "结构坚固，抗振动能力强"
    ],
    specifications: {
      "额定电压": "660V/1140V",
      "额定电流": "100A-630A",
      "防爆标志": "Ex d I Mb",
      "控制方式": "电压斜坡、电流限制",
      "启动时间": "1-60秒可调",
      "防护等级": "IP54",
      "环境温度": "-20℃~+40℃"
    },
    applications: [
      "煤矿井下输送机",
      "矿井通风机、水泵",
      "掘进机、采煤机",
      "矿山提升设备",
      "其他井下机械设备"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=explosion-proof%20electrical%20equipment%20for%20mining%20industry&sign=36bd279428be8a2b43b7ce7c4a07cfc5",
    priceRange: "¥18,000 - ¥95,000",
    isFeatured: false
  },
  {
    id: "mss-006",
    name: "矿用本安型软启动器",
    category: "矿用软启动器",
    description: "矿用本安型软启动器，专为煤矿井下环境设计，具有本质安全特性，适用于控制各种矿用电机设备的启动和停止。",
    features: [
      "本安型设计，符合煤矿安全标准",
      "体积小巧，安装方便",
      "低功耗设计，适合电池供电场合",
      "完善的保护功能，确保安全运行",
      "支持远程控制，提高操作安全性"
    ],
    specifications: {
      "额定电压": "127V/380V/660V",
      "额定电流": "10A-100A",
      "防爆标志": "Ex ia I Mb",
      "控制方式": "电压斜坡启动",
      "启动时间": "1-30秒可调",
      "防护等级": "IP54",
      "环境温度": "-20℃~+40℃"
    },
    applications: [
      "煤矿井下小型设备",
      "局部通风机",
      "小型水泵",
      "照明设备",
      "信号系统"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=mining%20intrinsically%20safe%20soft%20starter%20device&sign=f36ae1a93a246c04b5d8883891fad73d",
    priceRange: "¥4,500 - ¥22,000",
    isFeatured: false
  }
];