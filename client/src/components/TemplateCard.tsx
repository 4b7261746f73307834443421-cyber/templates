import { Link } from 'react-router-dom';
import { FiEye, FiEdit } from 'react-icons/fi';
import { Template } from '../types';

interface TemplateCardProps {
  template: Template;
}

export default function TemplateCard({ template }: TemplateCardProps) {
  return (
    <div className="card-hover group">
      <div className="relative aspect-video bg-gray-100 overflow-hidden">
        {template.thumbnail ? (
          <img
            src={template.thumbnail}
            alt={template.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
            <span className="text-primary-600 font-semibold text-lg">{template.name[0]}</span>
          </div>
        )}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
          <Link
            to={`/templates/${template._id}/preview`}
            className="p-3 bg-white rounded-full text-gray-800 hover:bg-primary-600 hover:text-white transition-colors"
          >
            <FiEye size={20} />
          </Link>
          <Link
            to={`/templates/${template._id}/customize`}
            className="p-3 bg-white rounded-full text-gray-800 hover:bg-primary-600 hover:text-white transition-colors"
          >
            <FiEdit size={20} />
          </Link>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded">
            {template.category}
          </span>
          <span className="text-xs text-gray-500">v{template.version}</span>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-1">{template.name}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{template.description}</p>
        
        {template.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {template.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
