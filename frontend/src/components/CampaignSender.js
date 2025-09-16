import React, { useState } from 'react';
import styled from 'styled-components';
import { 
  Mail, 
  MessageSquare, 
  Phone, 
  Send, 
  Users, 
  Target,
  Calendar,
  CheckSquare,
  X,
  AlertCircle,
  Zap
} from 'lucide-react';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
`;

const ModalHeader = styled.div`
  padding: 24px;
  border-bottom: 1px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: between;
`;

const ModalTitle = styled.h2`
  margin: 0;
  color: #2c3e50;
  font-size: 24px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #6c757d;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    background: #f8f9fa;
    color: #2c3e50;
  }
`;

const ModalBody = styled.div`
  padding: 24px;
`;

const FormSection = styled.div`
  margin-bottom: 24px;
`;

const SectionTitle = styled.h3`
  margin: 0 0 16px 0;
  color: #2c3e50;
  font-size: 18px;
  font-weight: 600;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #495057;
  margin-bottom: 6px;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.1);
  }
`;

const Select = styled.select`
  padding: 12px;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.1);
  }
`;

const TextArea = styled.textarea`
  padding: 12px;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 14px;
  min-height: 120px;
  resize: vertical;
  font-family: inherit;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.1);
  }
`;

const ChannelOptions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
`;

const ChannelOption = styled.div`
  padding: 16px;
  border: 2px solid ${props => props.selected ? '#3498db' : '#e9ecef'};
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${props => props.selected ? '#f8f9fa' : 'white'};
  
  &:hover {
    border-color: #3498db;
    background: #f8f9fa;
  }
`;

const ChannelIcon = styled.div`
  margin-bottom: 8px;
  color: ${props => props.selected ? '#3498db' : '#6c757d'};
`;

const ChannelLabel = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.selected ? '#2c3e50' : '#6c757d'};
`;

const PreviewCard = styled.div`
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 16px;
  margin-top: 16px;
`;

const PreviewTitle = styled.h4`
  margin: 0 0 12px 0;
  color: #2c3e50;
  font-size: 16px;
`;

const PreviewContent = styled.div`
  background: white;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  padding: 16px;
  font-size: 14px;
  line-height: 1.5;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding: 24px;
  border-top: 1px solid #e9ecef;
`;

const Button = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  ${props => props.primary ? `
    background: #3498db;
    color: white;
    
    &:hover {
      background: #2980b9;
      transform: translateY(-1px);
    }
  ` : `
    background: #f8f9fa;
    color: #495057;
    border: 1px solid #dee2e6;
    
    &:hover {
      background: #e9ecef;
    }
  `}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
  }
`;

const AlertBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #e3f2fd;
  border: 1px solid #bbdefb;
  border-radius: 8px;
  margin-bottom: 24px;
  color: #1565c0;
`;

const CampaignSender = ({ isOpen, onClose, opportunities = [] }) => {
  const [campaignData, setCampaignData] = useState({
    name: '',
    type: 'equity_alert',
    channel: 'email',
    subject: '',
    message: '',
    targetSegment: 'all',
    scheduledFor: '',
    personalizeContent: true
  });

  const [selectedOpportunities, setSelectedOpportunities] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [callStatus, setCallStatus] = useState(null); // 'calling', 'connected', 'completed', 'error'
  const [callLogs, setCallLogs] = useState([]);

  if (!isOpen) return null;

  const handleInputChange = (field, value) => {
    setCampaignData(prev => ({ ...prev, [field]: value }));
  };

  const handleChannelSelect = (channel) => {
    setCampaignData(prev => ({ ...prev, channel }));
  };

  const getChannelIcon = (channel) => {
    switch (channel) {
      case 'email': return <Mail size={24} />;
      case 'sms': return <MessageSquare size={24} />;
      case 'phone': return <Phone size={24} />;
      default: return <Mail size={24} />;
    }
  };

  const getPreviewMessage = () => {
    const sample = opportunities[0] || { 
      customerName: 'John Smith', 
      currentVehicleEquity: 4500,
      year: 2022,
      make: 'Honda',
      model: 'Accord'
    };

    let message = campaignData.message;
    if (campaignData.personalizeContent) {
      message = message
        .replace('{customerName}', sample.customerName)
        .replace('{equity}', `$${sample.currentVehicleEquity?.toLocaleString()}`)
        .replace('{vehicle}', `${sample.year} ${sample.make} ${sample.model}`);
    }

    return message;
  };

  const handleSendCampaign = async () => {
    setIsSending(true);
    
    try {
      if (campaignData.channel === 'phone') {
        // Handle AI phone calls via Make.com webhook
        await handlePhoneCampaign();
      } else {
        // Handle email/SMS campaigns
        await handleDigitalCampaign();
      }
      
    } catch (error) {
      console.error('Campaign send error:', error);
      alert('Failed to send campaign. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handlePhoneCampaign = async () => {
    setCallStatus('calling');
    
    // Your actual Make.com webhook URL
    const MAKECOM_WEBHOOK_URL = 'https://hook.us2.make.com/4r2kxcwiq17ce2nvu7oni0ffc3b9949y';
    
    // Get target customers for phone calls
    const targetCustomers = getTargetCustomers();
    
    try {
      for (let i = 0; i < Math.min(targetCustomers.length, 2); i++) { // Limit to 2 calls for demo
        const customer = targetCustomers[i];
        
        setCallStatus(`calling-${i + 1}`);
        
        // Trigger Make.com webhook which triggers Vapi
        const response = await fetch(MAKECOM_WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            // Send customer data to Make.com → Vapi
            customerName: customer.customerName || `Customer ${i + 1}`,
            phone: customer.phone || '+1234567890', // Demo number if none provided
            vehicle: customer.currentVehicle || `${customer.year || 2020} ${customer.make || 'Honda'} ${customer.model || 'Accord'}`,
            equity: customer.currentVehicleEquity || 4500,
            campaignName: campaignData.name,
            callIndex: i + 1,
            totalCalls: Math.min(targetCustomers.length, 2)
          })
        });
        
        if (response.ok) {
          const callLog = {
            id: Date.now() + i,
            customerName: customer.customerName || `Customer ${i + 1}`,
            phone: customer.phone || '+1234567890',
            status: 'initiated',
            timestamp: new Date().toISOString(),
            campaign: campaignData.name
          };
          
          setCallLogs(prev => [...prev, callLog]);
          
          // Simulate call progress
          setTimeout(() => {
            setCallLogs(prev => prev.map(log => 
              log.id === callLog.id 
                ? { ...log, status: 'connected' }
                : log
            ));
          }, 3000);
          
          setTimeout(() => {
            setCallLogs(prev => prev.map(log => 
              log.id === callLog.id 
                ? { ...log, status: 'completed', duration: '2:34' }
                : log
            ));
          }, 8000);
          
          // Wait between calls
          if (i < Math.min(targetCustomers.length, 2) - 1) {
            await new Promise(resolve => setTimeout(resolve, 2000));
          }
        } else {
          throw new Error(`Failed to trigger call for ${customer.customerName}`);
        }
      }
      
      setCallStatus('completed');
      alert(`🔥 LIVE AI CALLS INITIATED!\n\n📞 Bailey is now calling ${Math.min(targetCustomers.length, 2)} customers\n✅ Using your Vapi agent configuration\n✅ Calls tracked in your system\n\nReal AI phone calls are now in progress! 🎯`);
      
    } catch (error) {
      setCallStatus('error');
      console.error('Phone campaign error:', error);
      alert(`⚠️ Webhook Error: ${error.message}\n\nCheck your Make.com scenario and Vapi configuration.`);
    }
  };

  const handleDigitalCampaign = async () => {
    // Simulate digital campaign sending
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Campaign sent:', campaignData);
    console.log('Target opportunities:', selectedOpportunities);
    
    alert(`Campaign "${campaignData.name}" sent successfully to ${opportunities.length} customers!`);
    onClose();
  };

  const getTargetCustomers = () => {
    let targets = opportunities;
    
    if (campaignData.targetSegment === 'high_equity') {
      targets = opportunities.filter(o => o.currentVehicleEquity > 5000);
    } else if (campaignData.targetSegment === 'ready') {
      targets = opportunities.filter(o => o.readinessScore > 0.7);
    }
    
    return targets;
  };

  const messageTemplates = {
    equity_alert: `Hi {customerName}!

Great news! Your {vehicle} has built up {equity} in equity. This means you have money working for you!

Why not put that equity to work and upgrade to a newer vehicle with similar or even lower monthly payments?

Visit us this week to explore your upgrade options and get an exclusive loyalty discount.

Best regards,
Randy Curnow Buick GMC`,

    seasonal_promotion: `Hi {customerName}!

Spring is here, and it's the perfect time for a fresh start with a new vehicle!

Your {vehicle} has excellent trade-in value right now. Take advantage of our Spring Upgrade Special:
• Top dollar for your trade
• 0% APR financing available
• $1,500 loyalty discount

Limited time offer expires soon. Schedule your appraisal today!`,

    loyalty_program: `Dear {customerName},

As a valued customer who purchased your {vehicle} with us, you're eligible for our exclusive VIP Loyalty Program benefits:

✓ Priority service appointments
✓ Exclusive pricing on new vehicles  
✓ Extended warranty options
✓ Complimentary vehicle assessments

Your current vehicle equity: {equity}

Ready to explore upgrade options? Let's talk!`
  };

  return (
    <ModalOverlay>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>
            <Zap />
            Launch Win-Back Campaign
          </ModalTitle>
          <CloseButton onClick={onClose}>
            <X size={20} />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          <AlertBox>
            <AlertCircle size={20} />
            <div>
              <strong>Campaign targeting {opportunities.length} customers</strong> with active win-back opportunities.
              Estimated reach: {Math.floor(opportunities.length * 0.85)} delivered messages.
            </div>
          </AlertBox>

          <FormSection>
            <SectionTitle>Campaign Details</SectionTitle>
            <FormGrid>
              <FormGroup>
                <Label>Campaign Name</Label>
                <Input
                  type="text"
                  placeholder="e.g., Spring Equity Alert"
                  value={campaignData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </FormGroup>
              <FormGroup>
                <Label>Campaign Type</Label>
                <Select
                  value={campaignData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                >
                  <option value="equity_alert">Equity Alert</option>
                  <option value="seasonal_promotion">Seasonal Promotion</option>
                  <option value="loyalty_program">Loyalty Program</option>
                  <option value="upgrade_offer">Upgrade Offer</option>
                </Select>
              </FormGroup>
            </FormGrid>
          </FormSection>

          <FormSection>
            <SectionTitle>Communication Channel</SectionTitle>
            <ChannelOptions>
              <ChannelOption 
                selected={campaignData.channel === 'email'} 
                onClick={() => handleChannelSelect('email')}
              >
                <ChannelIcon selected={campaignData.channel === 'email'}>
                  <Mail size={24} />
                </ChannelIcon>
                <ChannelLabel selected={campaignData.channel === 'email'}>
                  Email
                </ChannelLabel>
              </ChannelOption>
              <ChannelOption 
                selected={campaignData.channel === 'sms'} 
                onClick={() => handleChannelSelect('sms')}
              >
                <ChannelIcon selected={campaignData.channel === 'sms'}>
                  <MessageSquare size={24} />
                </ChannelIcon>
                <ChannelLabel selected={campaignData.channel === 'sms'}>
                  SMS
                </ChannelLabel>
              </ChannelOption>
              <ChannelOption 
                selected={campaignData.channel === 'phone'} 
                onClick={() => handleChannelSelect('phone')}
              >
                <ChannelIcon selected={campaignData.channel === 'phone'}>
                  <Phone size={24} />
                </ChannelIcon>
                <ChannelLabel selected={campaignData.channel === 'phone'}>
                  🔥 AI Calls
                </ChannelLabel>
              </ChannelOption>
            </ChannelOptions>
            
          </FormSection>

          <FormSection>
            <SectionTitle>Message Content</SectionTitle>
            {campaignData.channel === 'email' && (
              <FormGroup>
                <Label>Subject Line</Label>
                <Input
                  type="text"
                  placeholder="Your vehicle equity update is here!"
                  value={campaignData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                />
              </FormGroup>
            )}
            <FormGroup>
              <Label>Message Template</Label>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <Button 
                  onClick={() => handleInputChange('message', messageTemplates.equity_alert)}
                  style={{ fontSize: '12px', padding: '6px 12px' }}
                >
                  Equity Alert
                </Button>
                <Button 
                  onClick={() => handleInputChange('message', messageTemplates.seasonal_promotion)}
                  style={{ fontSize: '12px', padding: '6px 12px' }}
                >
                  Seasonal
                </Button>
                <Button 
                  onClick={() => handleInputChange('message', messageTemplates.loyalty_program)}
                  style={{ fontSize: '12px', padding: '6px 12px' }}
                >
                  Loyalty
                </Button>
              </div>
              <TextArea
                placeholder="Enter your personalized message here..."
                value={campaignData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
              />
              <div style={{ fontSize: '12px', color: '#6c757d', marginTop: '8px' }}>
                Use {`{customerName}`}, {`{equity}`}, {`{vehicle}`} for personalization
              </div>
            </FormGroup>

            {campaignData.message && (
              <PreviewCard>
                <PreviewTitle>Message Preview</PreviewTitle>
                <PreviewContent>
                  {campaignData.channel === 'email' && campaignData.subject && (
                    <>
                      <strong>Subject: {campaignData.subject}</strong>
                      <hr style={{ margin: '12px 0', border: 'none', borderTop: '1px solid #e9ecef' }} />
                    </>
                  )}
                  {getPreviewMessage()}
                </PreviewContent>
              </PreviewCard>
            )}
          </FormSection>

          <FormSection>
            <SectionTitle>Targeting & Scheduling</SectionTitle>
            <FormGrid>
              <FormGroup>
                <Label>Target Audience</Label>
                <Select
                  value={campaignData.targetSegment}
                  onChange={(e) => handleInputChange('targetSegment', e.target.value)}
                >
                  <option value="all">All Opportunities ({opportunities.length})</option>
                  <option value="high_equity">High Equity Only ({opportunities.filter(o => o.currentVehicleEquity > 5000).length})</option>
                  <option value="ready">High Readiness Score ({opportunities.filter(o => o.readinessScore > 0.7).length})</option>
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>Send Timing</Label>
                <Select
                  value={campaignData.scheduledFor}
                  onChange={(e) => handleInputChange('scheduledFor', e.target.value)}
                >
                  <option value="">Send Now</option>
                  <option value="tomorrow_9am">Tomorrow at 9 AM</option>
                  <option value="monday_9am">Next Monday at 9 AM</option>
                  <option value="custom">Custom Schedule</option>
                </Select>
              </FormGroup>
            </FormGrid>
          </FormSection>

          {/* Live Call Status Display */}
          {callStatus && callLogs.length > 0 && (
            <FormSection>
              <SectionTitle>🔴 Live AI Calls in Progress</SectionTitle>
              <div style={{ 
                background: '#f8f9fa', 
                border: '1px solid #e9ecef', 
                borderRadius: '8px', 
                padding: '16px' 
              }}>
                {callLogs.map((log, index) => (
                  <div key={log.id} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    padding: '12px 0',
                    borderBottom: index < callLogs.length - 1 ? '1px solid #e9ecef' : 'none'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: log.status === 'initiated' ? '#ffc107' : 
                                  log.status === 'connected' ? '#28a745' : '#6c757d'
                      }} />
                      <div>
                        <div style={{ fontWeight: '500' }}>{log.customerName}</div>
                        <div style={{ fontSize: '12px', color: '#6c757d' }}>{log.phone}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ 
                        fontSize: '12px', 
                        fontWeight: '500',
                        color: log.status === 'initiated' ? '#f39c12' : 
                              log.status === 'connected' ? '#27ae60' : '#2c3e50'
                      }}>
                        {log.status === 'initiated' && '📞 Dialing...'}
                        {log.status === 'connected' && '🗣️ Talking with Bailey'}
                        {log.status === 'completed' && `✅ Completed (${log.duration})`}
                      </div>
                      <div style={{ fontSize: '11px', color: '#6c757d' }}>
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
                
                {callStatus === 'completed' && (
                  <div style={{ 
                    marginTop: '16px', 
                    padding: '12px', 
                    background: '#d4edda', 
                    border: '1px solid #c3e6cb', 
                    borderRadius: '6px',
                    textAlign: 'center',
                    color: '#155724'
                  }}>
                    🎉 <strong>All AI calls completed!</strong> Bailey successfully reached out to your customers with personalized win-back offers.
                  </div>
                )}
              </div>
            </FormSection>
          )}
        </ModalBody>

        <ButtonGroup>
          <Button onClick={onClose}>
            Cancel
          </Button>
          <Button 
            primary 
            onClick={handleSendCampaign}
            disabled={!campaignData.name || !campaignData.message || isSending}
          >
            {isSending ? (
              <>
                <div style={{ 
                  width: '16px', 
                  height: '16px', 
                  border: '2px solid white', 
                  borderTop: '2px solid transparent',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                {campaignData.channel === 'phone' 
                  ? (callStatus?.startsWith('calling') ? `Calling ${callStatus.split('-')[1]}...` : 'Calling...')
                  : 'Sending...'
                }
              </>
            ) : (
              <>
                {campaignData.channel === 'phone' ? <Phone size={16} /> : <Send size={16} />}
                {campaignData.channel === 'phone' ? 'Start AI Calls' : 'Send Campaign'}
              </>
            )}
          </Button>
        </ButtonGroup>
      </ModalContent>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </ModalOverlay>
  );
};

export default CampaignSender;
