import { useState, useRef, useEffect } from 'react';
import { Button, Input, Card, Avatar, List, FloatButton, Tooltip } from 'antd';
import { RobotOutlined, SendOutlined, UserOutlined, CloseOutlined, FilePdfOutlined } from '@ant-design/icons';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: React.ReactNode;
  timestamp: Date;
}

export default function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: '您好！我是您的专属物流管家助手。我可以帮您查找单据、核对账单，或者解答任何售后问题。',
      timestamp: new Date(),
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      let aiResponse: React.ReactNode = '收到，正在为您处理...';
      
      if (inputValue.includes('对账') || inputValue.includes('SOA')) {
        aiResponse = (
          <div>
            <p>已为您生成本月对账单（SOA），请确认：</p>
            <div className="bg-orange-50 p-2 rounded border border-orange-200 mt-2 cursor-pointer hover:bg-orange-100 transition-colors">
              <FilePdfOutlined className="text-red-500 mr-2" />
              <span className="text-orange-700 font-medium">2024年1月对账单.pdf</span>
            </div>
          </div>
        );
      } else if (inputValue.includes('提单') || inputValue.includes('BL')) {
        aiResponse = (
          <div>
            <p>为您找到以下提单文件：</p>
            <div className="bg-blue-50 p-2 rounded border border-blue-200 mt-2 mb-1 cursor-pointer hover:bg-blue-100 transition-colors">
              <FilePdfOutlined className="text-red-500 mr-2" />
              <span className="text-blue-700">BL-MSKU123456.pdf</span>
            </div>
            <div className="bg-blue-50 p-2 rounded border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors">
              <FilePdfOutlined className="text-red-500 mr-2" />
              <span className="text-blue-700">BL-MAEU789012.pdf</span>
            </div>
          </div>
        );
      } else if (inputValue.includes('发票')) {
        aiResponse = '请问您需要哪一个订单的发票？我可以帮您按订单号筛选。';
      } else {
        aiResponse = '好的，我已经记录您的需求，稍后会有专人与您联系。或者您可以尝试询问“下载提单”或“生成对账单”。';
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1000);
  };

  return (
    <>
      <FloatButton
        icon={<RobotOutlined />}
        type="primary"
        style={{ right: 24, bottom: 24, width: 56, height: 56 }}
        onClick={() => setIsOpen(!isOpen)}
        tooltip="AI物流助手"
      />
      
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] z-50 shadow-2xl rounded-xl overflow-hidden flex flex-col bg-white border border-gray-100 animate-fade-in-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Avatar icon={<RobotOutlined />} className="bg-white/20" />
              <div>
                <div className="font-bold">物流管家助手</div>
                <div className="text-xs opacity-80">AI Copilot Online</div>
              </div>
            </div>
            <Button 
              type="text" 
              icon={<CloseOutlined className="text-white" />} 
              onClick={() => setIsOpen(false)} 
              className="hover:bg-white/10"
            />
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            <List
              dataSource={messages}
              split={false}
              renderItem={(item) => (
                <div className={`mb-4 flex ${item.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex max-w-[85%] ${item.type === 'user' ? 'flex-row-reverse' : 'flex-row'} gap-2`}>
                    <Avatar 
                      size="small" 
                      icon={item.type === 'user' ? <UserOutlined /> : <RobotOutlined />} 
                      className={item.type === 'user' ? 'bg-blue-500' : 'bg-orange-500'}
                    />
                    <div className={`p-3 rounded-lg text-sm ${
                      item.type === 'user' 
                        ? 'bg-blue-500 text-white rounded-tr-none' 
                        : 'bg-white text-gray-800 shadow-sm rounded-tl-none border border-gray-100'
                    }`}>
                      {item.content}
                    </div>
                  </div>
                </div>
              )}
            />
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100">
            <div className="flex gap-2">
              <Input 
                placeholder="请输入您的问题，例如：查找提单..." 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onPressEnter={handleSend}
                className="rounded-full"
              />
              <Button 
                type="primary" 
                shape="circle" 
                icon={<SendOutlined />} 
                onClick={handleSend}
                className="bg-orange-500 hover:bg-orange-600 border-none"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
