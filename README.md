# CDI4Car: Driver Behavior Intent Dataset

面向驾驶员行为意图识别研究的多视角、多模态、高同步实车数据集

![CDI4Car](https://img.shields.io/badge/CDI4Car-v1.0-blue)
![Samples](https://img.shields.io/badge/Samples-940-green)
![Modalities](https://img.shields.io/badge/Modalities-4-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 数据集概览

CDI4Car (Car Driver Intent for Cars) 是一个面向驾驶员意图识别研究的真实驾驶数据集，基于 Jetson AGX Xavier 采集平台搭建，通过硬件同步触发实现多传感器高精度对齐。

### 核心数据

| 指标 | 数值 |
|------|------|
| 有效驾驶行为样本 | **940 个** |
| 直行样本 | 509 个 (54.1%) |
| 左换道样本 | 161 个 (17.1%) |
| 右换道样本 | 129 个 (13.7%) |
| 左转弯样本 | 72 个 (7.7%) |
| 右转弯样本 | 69 个 (7.3%) |

### 数据模态

- **4 路 GMSL 摄像头**：720P @ 30fps
  - 舱内驾驶员面部视频
  - 前向驾驶环境视频
  - 左后侧驾驶环境视频
  - 右后侧驾驶环境视频
- **GPS**：1 Hz 车辆位置
- **10 轴 IMU**：10 Hz 惯性测量（加速度、角速度、航向角）
- **标注文件**：JSON 格式行为标签

---

## 📝 申请获取数据集

本数据集面向学术研究与教学用途免费开放。请通过以下方式获取数据：

### 申请流程

1. 访问数据集网站，填写《数据集申请表》
2. 说明您的研究方向、所属机构及计划用途
3. 我们在 1-3 个工作日内审核申请
4. 审核通过后，通过邮件发送完整数据集的下载链接

### 数据集内容

| 项目 | 说明 |
|------|------|
| **完整数据集 (Full Package)** | 940 个样本 · 4 路同步视频 + GPS + IMU + 标注文件 · 申请后通过邮件发送下载链接 |

> 💡 所有数据文件需通过申请获取下载链接。严禁二次分发、转售或以其他方式对外公开原始数据。

---

## 🏗️ 采集平台

### 硬件系统

- **核心计算单元**：Jetson AGX Xavier
- **信息采集板**：FG96-8CH
- **摄像头**：4 路 GMSL（100° 超宽视场角）
- **位置传感器**：GPS 接收器（1 Hz）
- **惯性测量**：10 轴 IMU（10 Hz）
- **同步系统**：STM32 微控制器产生 30Hz PWM 信号作为全局硬件触发源
- **供电**：车载电源统一供电

### 软件系统

- **操作系统**：Ubuntu 20.04
- **视频流处理**：GStreamer（实时显示 + 硬件加速保存）
- **传感器数据**：ROS (Robot Operating System)
- **用户界面**：基于 QT 框架开发的图形化界面
- **同步策略**：硬件同步触发 + 软件时间戳对齐

### 部署场景

- 高速公路、城市快速路
- 结构化城市道路
- 非结构化乡村道路
- 白天、黄昏、夜间多光照条件

---

## 🏷️ 标注规范

### 标签类别

| 类别 ID | 行为类型 | 说明 |
|---------|---------|------|
| 0 | 直行 | 保持车道直行行驶 |
| 1 | 左换道 | 从当前车道向左换道 |
| 2 | 右换道 | 从当前车道向右换道 |
| 3 | 左转弯 | 在路口向左转弯 |
| 4 | 右转弯 | 在路口向右转弯 |

### 标注方法

- **时间窗口**：行为起始点前 **5 秒** 的完整数据
- **起始点判定**：
  - 换道行为：基于车道线检测
  - 转弯行为：基于 IMU 航向角速度 + 横向加速度阈值
- **人工校验**：所有自动判定结果经过人工复核确认

---

## 📁 数据结构

### 文件组织

```
CDI4Car/
├── videos/
│   ├── cabin/           # 舱内驾驶员面部视频
│   ├── front/           # 前向驾驶环境视频
│   ├── left_rear/       # 左后侧驾驶环境视频
│   └── right_rear/      # 右后侧驾驶环境视频
├── gps/
│   └── gps_data.csv     # 位置数据 (lat, lon, timestamp)
├── imu/
│   └── imu_data.csv     # 惯性测量数据 (accel, gyro, orientation)
├── labels/
│   └── annotations.json # 行为标注文件
└── splits/
    ├── train.txt        # 训练集划分
    ├── val.txt          # 验证集划分
    └── test.txt         # 测试集划分
```

### 标注文件格式 (annotations.json)

```json
{
  "dataset_version": "1.0",
  "total_samples": 940,
  "categories": ["going_straight", "left_lane_change", "right_lane_change", "left_turn", "right_turn"],
  "samples": [
    {
      "sample_id": "S00001",
      "category": "left_lane_change",
      "category_id": 1,
      "timestamp_start": "2024-01-15T08:23:15.000Z",
      "timestamp_end": "2024-01-15T08:23:20.000Z",
      "duration_seconds": 5.0,
      "videos": {
        "cabin": "videos/cabin/S00001_cabin.mp4",
        "front": "videos/front/S00001_front.mp4",
        "left_rear": "videos/left_rear/S00001_left_rear.mp4",
        "right_rear": "videos/right_rear/S00001_right_rear.mp4"
      },
      "gps": "gps/S00001_gps.csv",
      "imu": "imu/S00001_imu.csv",
      "scene": "urban_road",
      "lighting_condition": "daytime"
    }
  ]
}
```

### 数据示例加载 (PyTorch)

```python
import json
import torch
from torch.utils.data import Dataset, DataLoader
import cv2
import pandas as pd

class CDI4CarDataset(Dataset):
    def __init__(self, data_root, split='train', transform=None):
        self.data_root = data_root
        self.transform = transform
        
        # 加载划分文件
        with open(f'{data_root}/splits/{split}.txt', 'r') as f:
            self.sample_ids = [line.strip() for line in f]
        
        # 加载标注
        with open(f'{data_root}/labels/annotations.json', 'r') as f:
            self.annotations = json.load(f)
        
        self.category_map = {
            'going_straight': 0,
            'left_lane_change': 1,
            'right_lane_change': 2,
            'left_turn': 3,
            'right_turn': 4
        }

    def __len__(self):
        return len(self.sample_ids)

    def __getitem__(self, idx):
        sample_id = self.sample_ids[idx]
        ann = self.annotations['samples'][idx]
        
        # 加载视频帧
        frames = {}
        for view in ['cabin', 'front', 'left_rear', 'right_rear']:
            video_path = f"{self.data_root}/{ann['videos'][view]}"
            cap = cv2.VideoCapture(video_path)
            # ... 读取视频帧
        
        # 加载 GPS/IMU
        gps = pd.read_csv(f"{self.data_root}/{ann['gps']}")
        imu = pd.read_csv(f"{self.data_root}/{ann['imu']}")
        
        # 标签
        label = self.category_map[ann['category']]
        
        return {
            'sample_id': sample_id,
            'videos': frames,
            'gps': torch.tensor(gps.values),
            'imu': torch.tensor(imu.values),
            'label': label
        }
```

---

## 📊 数据统计

### 场景分布

| 场景类型 | 样本数 | 占比 |
|---------|--------|------|
| 高速公路 | - | - |
| 城市快速路 | - | - |
| 城市道路 | - | - |
| 乡村道路 | - | - |

### 光照条件

| 条件 | 样本数 | 占比 |
|------|--------|------|
| 白天 | - | - |
| 黄昏 | - | - |
| 夜间 | - | - |

---

## 📜 许可协议

本项目采用 **MIT License** 开源协议 - 详见 [LICENSE](LICENSE) 文件。

### 使用条款

- ✅ **学术研究**：免费使用，欢迎引用
- ✅ **教学用途**：免费使用
- ⚠️ **商业用途**：请联系作者授权
- ❌ **二次分发**：禁止将原始数据批量打包二次分发

### 引用

如果您在研究中使用了本数据集，请引用：

```bibtex
@misc{cdi4car2024,
  title={CDI4Car: A Multi-view Multi-modal Dataset for Driver Behavior Intent Recognition},
  author={CDI4Car Dataset Team},
  year={2024},
  howpublished={\url{https://cdi4car.example.org}},
  note={Version 1.0}
}
```

---

## 📞 联系与支持

- **邮箱联系**：zhongpanzhu@gmail.com（申请审核、技术支持）
- **数据集网站**：通过申请获取最新访问地址
- **论文链接**：待补充

---

## 📝 更新日志

| 版本 | 日期 | 更新内容 |
|------|------|---------|
| v1.0 | 2024 | 首个公开版本，940 个样本 |

---

## 🙏 致谢

感谢所有参与数据采集和标注工作的研究人员。

---

## ⭐ Star History

如果本数据集对您的研究有帮助，请给仓库 Star 支持我们的工作！
