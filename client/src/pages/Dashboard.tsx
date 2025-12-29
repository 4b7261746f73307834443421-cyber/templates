import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiExternalLink, FiEdit, FiTrash2, FiGlobe } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { deploymentsApi } from '../services/api';
import { Deployment } from '../types';
import { useAuthStore } from '../store/authStore';

export default function Dashboard() {
  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    loadDeployments();
  }, []);

  const loadDeployments = async () => {
    try {
      const response = await deploymentsApi.getAll();
      setDeployments(response.data.data);
    } catch (error) {
      console.error('Failed to load deployments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this deployment?')) return;

    try {
      await deploymentsApi.delete(id);
      toast.success('Deployment deleted');
      setDeployments(deployments.filter((d) => d._id !== id));
    } catch (error) {
      toast.error('Failed to delete deployment');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'deployed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'updating':
        return 'bg-blue-100 text-blue-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Welcome back, {user?.name}! Manage your deployed templates here.
            </p>
          </div>
          <Link to="/templates" className="btn btn-primary mt-4 md:mt-0 inline-flex items-center">
            <FiPlus className="mr-2" />
            New Deployment
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Total Deployments</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{deployments.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Active Sites</p>
            <p className="text-3xl font-bold text-green-600 mt-1">
              {deployments.filter((d) => d.status === 'deployed').length}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Subscription</p>
            <p className="text-3xl font-bold text-primary-600 mt-1 capitalize">
              {user?.subscription.plan}
            </p>
          </div>
        </div>

        {/* Deployments List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Your Deployments</h2>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div>
            </div>
          ) : deployments.length === 0 ? (
            <div className="text-center py-12">
              <FiGlobe className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-lg font-medium text-gray-900">No deployments yet</h3>
              <p className="mt-2 text-gray-500">Get started by deploying your first template.</p>
              <Link to="/templates" className="btn btn-primary mt-4 inline-flex items-center">
                <FiPlus className="mr-2" />
                Browse Templates
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {deployments.map((deployment) => (
                <div key={deployment._id} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-medium text-gray-900">
                          {deployment.projectName}
                        </h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(deployment.status)}`}>
                          {deployment.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        {typeof deployment.templateId === 'object' ? deployment.templateId.name : 'Template'}
                      </p>
                      {deployment.deploymentUrl && (
                        <a
                          href={deployment.deploymentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary-600 hover:text-primary-700 mt-1 inline-flex items-center"
                        >
                          {deployment.customDomain || deployment.deploymentUrl}
                          <FiExternalLink className="ml-1" size={14} />
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/deployments/${deployment._id}/edit`}
                        className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                      >
                        <FiEdit size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(deployment._id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
