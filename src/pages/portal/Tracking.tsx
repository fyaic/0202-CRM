import { useState, useEffect } from 'react';
import { message, Row, Col, Card, Button, Space, Statistic, Tag, Progress, Steps, Segmented, Modal, Form, Input, Select, DatePicker } from 'antd';
import { PlusOutlined, GlobalOutlined, CheckCircleOutlined, ClockCircleOutlined, EnvironmentOutlined, ContainerOutlined, AppstoreOutlined, BarsOutlined, CarOutlined, RocketOutlined } from '@ant-design/icons';
import PortalLayout from '@/components/layout/PortalLayout';
import type { PortalOrder } from '@/api/modules/portal';
import dayjs from 'dayjs';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet default icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// 城市坐标映射
const CITY_COORDINATES: Record<string, [number, number]> = {
  '深圳': [22.5431, 114.0579],
  '洛杉矶': [34.0522, -118.2437],
  '上海': [31.2304, 121.4737],
  '纽约': [40.7128, -74.0060],
  '宁波': [29.8683, 121.5440],
  '汉堡': [53.5511, 9.9937],
  '青岛': [36.0671, 120.3826],
  '鹿特丹': [51.9244, 4.4777],
};

// 辅助组件：用于调整地图视野以适应选中的订单
const MapUpdater = ({ activeOrder }: { activeOrder: PortalOrder | null }) => {
  const map = useMap();
  
  useEffect(() => {
    if (activeOrder) {
      const [startCity, endCity] = activeOrder.route.split('-');
      const start = CITY_COORDINATES[startCity] || [20, 0];
      const end = CITY_COORDINATES[endCity] || [20, 0];
      
      if (start && end) {
        const bounds = L.latLngBounds([start, end]);
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [activeOrder, map]);

  return null;
};

// 真实交互地图组件
const MapView = ({ orders, onSelectOrder }: { orders: PortalOrder[], onSelectOrder: (order: PortalOrder) => void }) => {
  const [activeOrder, setActiveOrder] = useState<PortalOrder | null>(orders[0] || null);

  useEffect(() => {
    if (orders.length > 0 && !activeOrder) {
      setActiveOrder(orders[0]);
    }
  }, [orders]);

  const handleOrderClick = (order: PortalOrder) => {
    setActiveOrder(order);
    onSelectOrder(order);
  };

  return (
    <div className="relative w-full h-[700px] bg-white rounded-xl overflow-hidden border border-gray-200 shadow-inner group z-0">
      <MapContainer center={[20, 0]} zoom={2} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapUpdater activeOrder={activeOrder} />

        {orders.map((order) => {
           const [startCity, endCity] = order.route.split('-');
           // 简单的模糊匹配，如果没有坐标则给默认值，避免崩溃
           const startKey = Object.keys(CITY_COORDINATES).find(k => startCity.includes(k)) || '深圳';
           const endKey = Object.keys(CITY_COORDINATES).find(k => endCity.includes(k)) || '洛杉矶';
           
           const start = CITY_COORDINATES[startKey];
           const end = CITY_COORDINATES[endKey];
           
           if (!start || !end) return null;

           const isActive = activeOrder?.id === order.id;

           return (
             <div key={order.id}>
                {/* 路线 */}
               <Polyline 
                 positions={[start, end]} 
                 pathOptions={{ 
                   color: isActive ? '#ff6b35' : '#bfbfbf', 
                   weight: isActive ? 4 : 2,
                   opacity: isActive ? 1 : 0.5,
                   dashArray: isActive ? undefined : '5, 10'
                 }}
                 eventHandlers={{
                   click: () => handleOrderClick(order)
                 }}
               />
               
               {/* 起点 Marker */}
               <Marker position={start} eventHandlers={{ click: () => handleOrderClick(order) }}>
                 <Popup>
                   <div className="text-xs font-bold">起点: {startCity}</div>
                 </Popup>
               </Marker>

               {/* 终点 Marker */}
               <Marker position={end} eventHandlers={{ click: () => handleOrderClick(order) }}>
                 <Popup>
                   <div className="text-xs font-bold">终点: {endCity}</div>
                   <div>订单: {order.orderNo}</div>
                 </Popup>
               </Marker>
             </div>
           );
        })}
      </MapContainer>

      <div className="absolute top-6 left-16 z-[400]">
        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-100 max-w-xs">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="font-bold text-gray-800">全球物流监控</span>
          </div>
          <div className="text-xs text-gray-500">
            实时追踪海运、空运及陆运订单动态。
          </div>
        </div>
      </div>

      {/* 底部详情卡片 - 保持原样 */}
      {activeOrder && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-[90%] max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden z-[400] animate-slide-up border border-gray-100">
           <div className="h-1 bg-orange-500 w-full"></div>
           <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 text-lg">
                  <ContainerOutlined />
                </div>
                <div>
                  <div className="text-base font-bold text-gray-800 flex items-center gap-2">
                    {activeOrder.orderNo}
                    <Tag color="orange" className="m-0 text-xs">{activeOrder.status === 'shipped' ? '运输中' : activeOrder.status}</Tag>
                  </div>
                  <div className="text-gray-500 text-xs mt-0.5">
                    {activeOrder.route} • {activeOrder.supplier}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-xl font-bold text-gray-800">{activeOrder.progress}%</div>
                <div className="text-gray-500 text-xs">ETA {activeOrder.eta}</div>
              </div>
           </div>
           
           {/* 迷你进度条 */}
           <div className="bg-gray-50 px-4 py-2 border-t border-gray-100 flex justify-between text-[10px] text-gray-500">
              <div className={`flex items-center gap-1 ${activeOrder.progress >= 0 ? 'text-green-600 font-medium' : ''}`}>
                <CheckCircleOutlined /> PO下达
              </div>
              <div className={`flex items-center gap-1 ${activeOrder.progress >= 20 ? 'text-green-600 font-medium' : ''}`}>
                <CheckCircleOutlined /> 提货
              </div>
              <div className={`flex items-center gap-1 ${activeOrder.progress >= 40 ? 'text-green-600 font-medium' : ''}`}>
                <CheckCircleOutlined /> 报关
              </div>
              <div className={`flex items-center gap-1 ${activeOrder.progress >= 60 ? 'text-green-600 font-medium' : ''}`}>
                <RocketOutlined /> 开船
              </div>
              <div className={`flex items-center gap-1 ${activeOrder.progress >= 80 ? 'text-green-600 font-medium' : ''}`}>
                <EnvironmentOutlined /> 到港
              </div>
              <div className={`flex items-center gap-1 ${activeOrder.progress >= 100 ? 'text-green-600 font-medium' : ''}`}>
                <CarOutlined /> 派送
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

const generateMockOrders = (): PortalOrder[] => {
  return [
    {
      id: 'order-1',
      orderNo: 'MSKU123456',
      supplier: '我司',
      route: '深圳-洛杉矶',
      status: 'customs',
      currentLocation: '深圳港',
      etd: '2024-01-15',
      eta: '2024-02-20',
      progress: 40,
    },
    {
      id: 'order-2',
      orderNo: 'MAEU789012',
      supplier: '马士基直客',
      route: '上海-纽约',
      status: 'shipped',
      currentLocation: '太平洋',
      etd: '2024-01-10',
      eta: '2024-02-15',
      progress: 65,
    },
    {
      id: 'order-3',
      orderNo: 'COSCO345678',
      supplier: '中远海运',
      route: '宁波-汉堡',
      status: 'delivered',
      currentLocation: '汉堡港',
      etd: '2024-01-05',
      eta: '2024-02-10',
      progress: 100,
    },
    {
      id: 'order-4',
      orderNo: 'HMM901234',
      supplier: 'HMM',
      route: '青岛-鹿特丹',
      status: 'pending',
      currentLocation: '青岛港',
      etd: '2024-01-20',
      eta: '2024-02-25',
      progress: 10,
    },
  ];
};

export default function Tracking() {
  const [orders, setOrders] = useState<PortalOrder[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<PortalOrder | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const mockOrders = generateMockOrders();
      setOrders(mockOrders);
      if (mockOrders.length > 0) {
        setSelectedOrder(mockOrders[0]);
      }
    } catch (error) {
      message.error('加载订单失败');
    }
  };

  const handleAddExternalOrder = async (values: any) => {
    try {
      const newOrder: PortalOrder = {
        id: `order-${Date.now()}`,
        orderNo: values.orderNo || '',
        supplier: values.supplier || '',
        route: values.route || '',
        status: 'pending',
        currentLocation: '已下单',
        etd: values.etd ? dayjs(values.etd).format('YYYY-MM-DD') : '',
        eta: values.eta ? dayjs(values.eta).format('YYYY-MM-DD') : '',
        progress: 0,
        containerType: values.containerType || '40HQ',
      };
      setOrders([...orders, newOrder]);
      message.success('外部订单已添加');
      setModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error('添加失败');
    }
  };

  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = {
      pending: 'default',
      customs: 'processing',
      shipped: 'processing',
      delivered: 'success',
      exception: 'error',
    };
    return colorMap[status] || 'default';
  };

  const getStatusText = (status: string) => {
    const textMap: Record<string, string> = {
      pending: '待处理',
      customs: '报关中',
      shipped: '运输中',
      delivered: '已送达',
      exception: '异常',
    };
    return textMap[status] || status;
  };

  const getSteps = (order: PortalOrder) => {
    const steps = [
      {
        title: 'PO下达',
        status: 'finish',
        icon: <CheckCircleOutlined />,
      },
      {
        title: '工厂提货',
        status: order.progress >= 20 ? 'finish' : 'wait',
        icon: order.progress >= 20 ? <CheckCircleOutlined /> : <ClockCircleOutlined />,
      },
      {
        title: '报关',
        status: order.progress >= 40 ? 'finish' : order.status === 'customs' ? 'process' : 'wait',
        icon: order.progress >= 40 ? <CheckCircleOutlined /> : <ClockCircleOutlined />,
      },
      {
        title: '开船',
        status: order.progress >= 60 ? 'finish' : order.status === 'shipped' ? 'process' : 'wait',
        icon: order.progress >= 60 ? <CheckCircleOutlined /> : <ClockCircleOutlined />,
      },
      {
        title: '到港',
        status: order.progress >= 80 ? 'finish' : 'wait',
        icon: order.progress >= 80 ? <CheckCircleOutlined /> : <ClockCircleOutlined />,
      },
      {
        title: '派送',
        status: order.progress >= 100 ? 'finish' : 'wait',
        icon: order.progress >= 100 ? <CheckCircleOutlined /> : <ClockCircleOutlined />,
      },
    ];
    return steps;
  };

  const inTransitCount = orders.filter(o => o.status === 'shipped' || o.status === 'customs').length;
  const deliveredCount = orders.filter(o => o.status === 'delivered').length;
  const pendingCount = orders.filter(o => o.status === 'pending').length;

  return (
    <PortalLayout>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">订单指挥中心</h1>
          <Space>
            <Segmented
              options={[
                { label: '列表', value: 'list', icon: <BarsOutlined /> },
                { label: '地图', value: 'map', icon: <GlobalOutlined /> },
              ]}
              value={viewMode}
              onChange={(value) => setViewMode(value as 'list' | 'map')}
            />
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
              添加外部订单
            </Button>
          </Space>
        </div>

        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={8}>
            <Card>
              <Statistic
                title="运输中"
                value={inTransitCount}
                prefix={<ContainerOutlined />}
                valueStyle={{ color: '#ff6b35' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <Statistic
                title="已送达"
                value={deliveredCount}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <Statistic
                title="待处理"
                value={pendingCount}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: '#ff9f43' }}
              />
            </Card>
          </Col>
        </Row>

        <Card className="mb-6" style={{ backgroundColor: '#fff5f0', borderColor: '#ff6b35' }}>
          <div className="flex items-start gap-3">
            <GlobalOutlined className="text-2xl text-orange-500" />
            <div>
              <div className="font-semibold text-orange-700 mb-1">跨供应商统一追踪</div>
              <div className="text-sm text-orange-600">
                无论承运人是谁，系统通过统一的数据标准展示所有订单状态。您可以录入发给其他供应商的订单，系统自动抓取船司数据，帮您统一追踪。
              </div>
            </div>
          </div>
        </Card>

        {viewMode === 'map' ? (
          <MapView orders={orders} onSelectOrder={(order) => setSelectedOrder(order)} />
        ) : (
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={8}>
              <Card title="订单列表" className="h-full">
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedOrder?.id === order.id
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-orange-300'
                      }`}
                      onClick={() => setSelectedOrder(order)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold">{order.orderNo}</div>
                          <div className="text-sm text-gray-500">{order.supplier}</div>
                        </div>
                        <Tag color={getStatusColor(order.status)}>
                          {getStatusText(order.status)}
                        </Tag>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">{order.route}</div>
                      <Progress percent={order.progress} strokeColor="#ff6b35" size="small" showInfo={false} />
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
  
            <Col xs={24} lg={16}>
              {selectedOrder ? (
                <>
                  <Card className="mb-4">
                    <Row gutter={[16, 16]}>
                      <Col xs={24} sm={12}>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-orange-500">{selectedOrder.orderNo}</div>
                          <div className="text-gray-500 mt-1">{selectedOrder.supplier}</div>
                        </div>
                      </Col>
                      <Col xs={24} sm={12}>
                        <div className="flex items-center gap-2 justify-center">
                          <EnvironmentOutlined className="text-orange-500" />
                          <span className="text-lg font-semibold">{selectedOrder.currentLocation}</span>
                        </div>
                      </Col>
                    </Row>
                  </Card>
  
                  <Card className="mb-4">
                    <Steps current={Math.floor(selectedOrder.progress / 20)} size="small" items={[
                      { title: 'PO下达', icon: <CheckCircleOutlined /> },
                      { title: '提货', icon: <CheckCircleOutlined /> },
                      { title: '报关', icon: <CheckCircleOutlined /> },
                      { title: '开船', icon: <RocketOutlined /> },
                      { title: '到港', icon: <EnvironmentOutlined /> },
                      { title: '派送', icon: <CarOutlined /> },
                    ]} />
                  </Card>
  
                  <Card title="运输详情">
                    <Row gutter={[16, 16]}>
                      <Col xs={12} sm={6}>
                        <div className="text-center">
                          <div className="text-sm text-gray-500">航线</div>
                          <div className="font-semibold">{selectedOrder.route}</div>
                        </div>
                      </Col>
                      <Col xs={12} sm={6}>
                        <div className="text-center">
                          <div className="text-sm text-gray-500">预计开船</div>
                          <div className="font-semibold">{selectedOrder.etd}</div>
                        </div>
                      </Col>
                      <Col xs={12} sm={6}>
                        <div className="text-center">
                          <div className="text-sm text-gray-500">预计到港</div>
                          <div className="font-semibold">{selectedOrder.eta}</div>
                        </div>
                      </Col>
                      <Col xs={12} sm={6}>
                        <div className="text-center">
                          <div className="text-sm text-gray-500">运输进度</div>
                          <div className="font-semibold text-orange-500">{selectedOrder.progress}%</div>
                        </div>
                      </Col>
                    </Row>
                  </Card>
                </>
              ) : (
                <Card className="h-full flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <ContainerOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                    <div>请选择一个订单查看详情</div>
                  </div>
                </Card>
              )}
            </Col>
          </Row>
        )}
      </div>
    </PortalLayout>
  );
}
