import React, { useState, useRef, useCallback } from 'react';
import { Camera, Upload, Video, Download, AlertTriangle, Eye, FileText, Zap, Target, Shield } from 'lucide-react';
import CameraCapture from './components/CameraCapture';
import DetectionResults from './components/DetectionResults';
import ForensicReport from './components/ForensicReport';
import LoadingAnalysis from './components/LoadingAnalysis';

interface Detection {
  id: string;
  class: string;
  confidence: number;
  bbox: [number, number, number, number];
  description: string;
  forensicSignificance: string;
}

interface AnalysisResult {
  detections: Detection[];
  imageUrl: string;
  timestamp: string;
  metadata: {
    resolution: string;
    fileSize: string;
    format: string;
  };
}

function App() {
  const [activeTab, setActiveTab] = useState<'upload' | 'camera' | 'video'>('upload');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [showReport, setShowReport] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  // Simulated YOLO v11 detection results for demonstration
  const simulateYOLODetection = useCallback((imageUrl: string, fileName: string): Promise<AnalysisResult> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockDetections: Detection[] = [
          {
            id: 'det_001',
            class: 'knife',
            confidence: 0.94,
            bbox: [120, 80, 200, 300],
            description: 'Sharp-edged blade weapon detected',
            forensicSignificance: 'Primary weapon evidence - requires immediate chain of custody documentation'
          },
          {
            id: 'det_002',
            class: 'blood_stain',
            confidence: 0.87,
            bbox: [350, 150, 450, 250],
            description: 'Biological material consistent with blood spatter',
            forensicSignificance: 'DNA evidence potential - collect for laboratory analysis'
          },
          {
            id: 'det_003',
            class: 'fingerprint',
            confidence: 0.76,
            bbox: [500, 200, 580, 280],
            description: 'Latent fingerprint pattern detected',
            forensicSignificance: 'Identity evidence - suitable for AFIS comparison'
          },
          {
            id: 'det_004',
            class: 'shell_casing',
            confidence: 0.91,
            bbox: [200, 400, 240, 440],
            description: 'Brass shell casing',
            forensicSignificance: 'Ballistic evidence - firearm identification possible'
          }
        ];

        resolve({
          detections: mockDetections,
          imageUrl,
          timestamp: new Date().toISOString(),
          metadata: {
            resolution: '1920x1080',
            fileSize: '2.4 MB',
            format: fileName.split('.').pop()?.toUpperCase() || 'UNKNOWN'
          }
        });
      }, 3000);
    });
  }, []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setIsAnalyzing(true);
    
    try {
      const result = await simulateYOLODetection(imageUrl, file.name);
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCameraCapture = async (imageUrl: string) => {
    setIsAnalyzing(true);
    
    try {
      const result = await simulateYOLODetection(imageUrl, 'camera_capture.jpg');
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setAnalysisResult(null);
    setShowReport(false);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-blue-400/20 backdrop-blur-xl bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Shield className="w-8 h-8 text-blue-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  ForensicAI Analyzer
                </h1>
                <p className="text-sm text-blue-300/80">YOLO v11 Crime Scene Detection System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>AI Model Active</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {!analysisResult && !isAnalyzing ? (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-400/20 rounded-full px-4 py-2 text-sm">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-blue-300">Powered by YOLO v11 Neural Network</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Advanced Forensic Evidence Detection
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Upload crime scene images or capture live footage for AI-powered analysis and automated forensic reporting
              </p>
            </div>

            {/* Input Tabs */}
            <div className="flex justify-center">
              <div className="flex bg-black/30 rounded-xl p-1 border border-blue-400/20">
                {[
                  { key: 'upload', label: 'Upload Image', icon: Upload },
                  { key: 'camera', label: 'Live Camera', icon: Camera },
                  { key: 'video', label: 'Video Analysis', icon: Video }
                ].map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key as any)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-200 ${
                      activeTab === key
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Interface */}
            <div className="max-w-2xl mx-auto">
              {activeTab === 'upload' && (
                <div className="bg-black/20 backdrop-blur-xl border border-blue-400/20 rounded-2xl p-8">
                  <div 
                    className="border-2 border-dashed border-blue-400/40 rounded-xl p-12 text-center hover:border-blue-400/60 transition-colors cursor-pointer group"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-16 h-16 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-semibold mb-2">Upload Crime Scene Image</h3>
                    <p className="text-slate-400 mb-4">Drag and drop or click to select image files</p>
                    <p className="text-sm text-slate-500">Supports JPG, PNG, WEBP formats</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'camera' && (
                <div className="bg-black/20 backdrop-blur-xl border border-blue-400/20 rounded-2xl overflow-hidden">
                  <CameraCapture onCapture={handleCameraCapture} />
                </div>
              )}

              {activeTab === 'video' && (
                <div className="bg-black/20 backdrop-blur-xl border border-blue-400/20 rounded-2xl p-8">
                  <div 
                    className="border-2 border-dashed border-purple-400/40 rounded-xl p-12 text-center hover:border-purple-400/60 transition-colors cursor-pointer group"
                    onClick={() => videoInputRef.current?.click()}
                  >
                    <Video className="w-16 h-16 text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-semibold mb-2">Upload Video Evidence</h3>
                    <p className="text-slate-400 mb-4">AI will analyze each frame for forensic evidence</p>
                    <p className="text-sm text-slate-500">Supports MP4, MOV, AVI formats</p>
                    <input
                      ref={videoInputRef}
                      type="file"
                      accept="video/*"
                      className="hidden"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                {
                  icon: Target,
                  title: 'Weapon Detection',
                  description: 'Identifies knives, guns, and other weapons with high accuracy',
                  color: 'red'
                },
                {
                  icon: Eye,
                  title: 'Biological Evidence',
                  description: 'Detects blood patterns, stains, and biological materials',
                  color: 'blue'
                },
                {
                  icon: FileText,
                  title: 'Automated Reports',
                  description: 'Generates professional forensic reports in PDF format',
                  color: 'green'
                }
              ].map(({ icon: Icon, title, description, color }) => (
                <div key={title} className="bg-black/20 backdrop-blur-xl border border-blue-400/20 rounded-xl p-6 hover:border-blue-400/40 transition-colors">
                  <Icon className={`w-8 h-8 mb-4 text-${color}-400`} />
                  <h3 className="text-lg font-semibold mb-2">{title}</h3>
                  <p className="text-slate-400 text-sm">{description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : isAnalyzing ? (
          <LoadingAnalysis />
        ) : analysisResult ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Analysis Complete</h2>
                <p className="text-slate-300">
                  {analysisResult.detections.length} evidence items detected
                </p>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowReport(true)}
                  className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Generate Report</span>
                </button>
                <button
                  onClick={resetAnalysis}
                  className="flex items-center space-x-2 bg-slate-600 hover:bg-slate-700 px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  <span>New Analysis</span>
                </button>
              </div>
            </div>

            <DetectionResults result={analysisResult} />

            {showReport && (
              <ForensicReport 
                result={analysisResult} 
                onClose={() => setShowReport(false)}
              />
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default App;