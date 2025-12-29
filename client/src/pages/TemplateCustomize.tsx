import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiSave, FiEye, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { templatesApi, deploymentsApi } from '../services/api';
import { Template, TemplateConfig } from '../types';
import { useAuthStore } from '../store/authStore';

export default function TemplateCustomize() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  
  const [template, setTemplate] = useState<Template | null>(null);
  const [config, setConfig] = useState<TemplateConfig | null>(null);
  const [projectName, setProjectName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isDeploying, setIsDeploying] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    loadTemplate();
  }, [id]);

  const loadTemplate = async () => {
    if (!id) return;
    
    try {
      const [templateRes, configRes] = await Promise.all([
        templatesApi.getById(id),
        templatesApi.getConfig(id),
      ]);
      
      setTemplate(templateRes.data.data);
      setConfig(configRes.data.data.defaultConfig);
      setProjectName(templateRes.data.data.templateId.toLowerCase().replace(/\s+/g, '-'));
    } catch (error) {
      toast.error('Failed to load template');
      navigate('/templates');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfigChange = (section: string, key: string, value: any) => {
    if (!config) return;
    
    setConfig({
      ...config,
      [section]: {
        ...config[section],
        [key]: value,
      },
    });
  };

  const handleNestedChange = (section: string, subsection: string, key: string, value: any) => {
    if (!config) return;
    
    setConfig({
      ...config,
      [section]: {
        ...config[section],
        [subsection]: {
          ...(config[section] as any)?.[subsection],
          [key]: value,
        },
      },
    });
  };

  const handlePreview = async () => {
    if (!id || !config) return;
    
    try {
      const response = await deploymentsApi.preview({
        templateId: id,
        customConfig: config,
      });
      setPreviewUrl(response.data.data.previewUrl);
      window.open(response.data.data.previewUrl, '_blank');
    } catch (error) {
      toast.error('Failed to generate preview');
    }
  };

  const handleDeploy = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to deploy');
      navigate('/login');
      return;
    }

    if (!id || !config || !projectName) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!/^[a-z0-9-]+$/.test(projectName)) {
      toast.error('Project name can only contain lowercase letters, numbers, and hyphens');
      return;
    }

    setIsDeploying(true);

    try {
      const response = await deploymentsApi.create({
        templateId: id,
        projectName,
        customConfig: config,
      });

      if (response.data.data.status === 'deployed') {
        toast.success('Template deployed successfully!');
        navigate('/dashboard');
      } else {
        toast.error('Deployment failed. Please try again.');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Deployment failed');
    } finally {
      setIsDeploying(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!template || !config) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/templates')}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <FiArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{template.name}</h1>
                <p className="text-sm text-gray-500">Customize your template</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handlePreview}
                className="btn btn-secondary inline-flex items-center"
              >
                <FiEye className="mr-2" />
                Preview
              </button>
              <button
                onClick={handleDeploy}
                disabled={isDeploying}
                className="btn btn-primary inline-flex items-center disabled:opacity-50"
              >
                <FiSave className="mr-2" />
                {isDeploying ? 'Deploying...' : 'Deploy'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configuration Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Name */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Project Settings</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project Name *
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                  className="input"
                  placeholder="my-awesome-site"
                />
                <p className="text-xs text-gray-500 mt-1">
                  This will be used in your deployment URL
                </p>
              </div>
            </div>

            {/* Site Settings */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Site Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Site Title
                  </label>
                  <input
                    type="text"
                    value={config.site?.title || ''}
                    onChange={(e) => handleConfigChange('site', 'title', e.target.value)}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={config.site?.description || ''}
                    onChange={(e) => handleConfigChange('site', 'description', e.target.value)}
                    className="input"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Branding */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Branding</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={config.branding?.company_name || ''}
                    onChange={(e) => handleConfigChange('branding', 'company_name', e.target.value)}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={config.branding?.tagline || ''}
                    onChange={(e) => handleConfigChange('branding', 'tagline', e.target.value)}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Logo URL
                  </label>
                  <input
                    type="url"
                    value={config.branding?.logo?.url || ''}
                    onChange={(e) => handleNestedChange('branding', 'logo', 'url', e.target.value)}
                    className="input"
                    placeholder="https://example.com/logo.png"
                  />
                </div>
              </div>
            </div>

            {/* Colors */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Colors</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['primary', 'secondary', 'accent', 'background', 'text', 'heading'].map((color) => (
                  <div key={color}>
                    <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                      {color}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={config.colors?.[color as keyof typeof config.colors] || '#000000'}
                        onChange={(e) => handleConfigChange('colors', color, e.target.value)}
                        className="w-10 h-10 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={config.colors?.[color as keyof typeof config.colors] || ''}
                        onChange={(e) => handleConfigChange('colors', color, e.target.value)}
                        className="input flex-1"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={config.contact?.email || ''}
                    onChange={(e) => handleConfigChange('contact', 'email', e.target.value)}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={config.contact?.phone || ''}
                    onChange={(e) => handleConfigChange('contact', 'phone', e.target.value)}
                    className="input"
                  />
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Social Links</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['facebook', 'twitter', 'instagram', 'linkedin', 'youtube'].map((social) => (
                  <div key={social}>
                    <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                      {social}
                    </label>
                    <input
                      type="url"
                      value={config.social?.[social as keyof typeof config.social] || ''}
                      onChange={(e) => handleConfigChange('social', social, e.target.value)}
                      className="input"
                      placeholder={`https://${social}.com/...`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Preview</h2>
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
                {template.thumbnail ? (
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No preview available
                  </div>
                )}
              </div>
              <p className="text-sm text-gray-600 mb-4">{template.description}</p>
              <div className="space-y-2">
                <p className="text-sm">
                  <span className="font-medium">Category:</span>{' '}
                  <span className="capitalize">{template.category}</span>
                </p>
                <p className="text-sm">
                  <span className="font-medium">Version:</span> {template.version}
                </p>
              </div>
              {template.features.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2">Features:</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {template.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
