'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  PlusIcon,
  XMarkIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { AuctionFormData } from '@/types';

interface CreateAuctionFormProps {
  onSubmit: (formData: AuctionFormData) => Promise<void>;
  initialData?: Partial<AuctionFormData>;
  loading?: boolean;
}

const energyTypes = [
  { value: 'solar', label: 'Solar' },
  { value: 'wind', label: 'Wind' },
  { value: 'hydro', label: 'Hydro' },
  { value: 'geothermal', label: 'Geothermal' },
  { value: 'biomass', label: 'Biomass' }
];

const commonCertifications = [
  'REC (Renewable Energy Certificate)',
  'Green-e Energy',
  'WREGIS',
  'Low Impact Hydro',
  'EPA Green Power',
  'CRS (California Renewable Energy)',
  'SFI Certified'
];

export function CreateAuctionForm({ onSubmit, initialData, loading = false }: CreateAuctionFormProps) {
  const [formData, setFormData] = useState<AuctionFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    energyType: initialData?.energyType || 'solar',
    totalSupply: initialData?.totalSupply || 0,
    minimumBid: initialData?.minimumBid || 0,
    duration: initialData?.duration || 24,
    location: initialData?.location || '',
    certifications: initialData?.certifications || [],
    images: initialData?.images || []
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState(1);
  const [newCertification, setNewCertification] = useState('');

  const validateStep = (stepNumber: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (stepNumber === 1) {
      if (!formData.title.trim()) {
        newErrors.title = 'Title is required';
      }
      if (!formData.description.trim()) {
        newErrors.description = 'Description is required';
      }
      if (!formData.energyType) {
        newErrors.energyType = 'Energy type is required';
      }
    }

    if (stepNumber === 2) {
      if (formData.totalSupply <= 0) {
        newErrors.totalSupply = 'Total supply must be greater than 0';
      }
      if (formData.minimumBid <= 0) {
        newErrors.minimumBid = 'Minimum bid must be greater than 0';
      }
      if (formData.duration <= 0) {
        newErrors.duration = 'Duration must be greater than 0';
      }
    }

    if (stepNumber === 3) {
      if (!formData.location.trim()) {
        newErrors.location = 'Location is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateStep(3)) {
      try {
        await onSubmit(formData);
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }
  };

  const addCertification = (certification: string) => {
    if (certification && !formData.certifications.includes(certification)) {
      setFormData(prev => ({
        ...prev,
        certifications: [...prev.certifications, certification]
      }));
    }
    setNewCertification('');
  };

  const removeCertification = (certification: string) => {
    setFormData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(c => c !== certification)
    }));
  };

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div>
        <h3 className="text-lg font-semibold text-primary-500 mb-4">
          Basic Information
        </h3>
      </div>

      <div>
        <Label htmlFor="title" className="text-base font-medium">
          Auction Title *
        </Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
          placeholder="e.g., Solar Energy Farm - Texas"
          className={errors.title ? 'border-red-500' : ''}
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title}</p>
        )}
      </div>

      <div>
        <Label htmlFor="description" className="text-base font-medium">
          Description *
        </Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Describe your energy source, production capacity, and any unique features..."
          rows={4}
          className={errors.description ? 'border-red-500' : ''}
        />
        {errors.description && (
          <p className="text-red-500 text-sm mt-1">{errors.description}</p>
        )}
      </div>

      <div>
        <Label className="text-base font-medium">Energy Type *</Label>
        <Select
          value={formData.energyType}
          onValueChange={(value) => setFormData(prev => ({ ...prev, energyType: value as any }))}
        >
          <SelectTrigger className={errors.energyType ? 'border-red-500' : ''}>
            <SelectValue placeholder="Select energy type" />
          </SelectTrigger>
          <SelectContent>
            {energyTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.energyType && (
          <p className="text-red-500 text-sm mt-1">{errors.energyType}</p>
        )}
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div>
        <h3 className="text-lg font-semibold text-primary-500 mb-4">
          Auction Parameters
        </h3>
      </div>

      <div>
        <Label htmlFor="totalSupply" className="text-base font-medium">
          Total Energy Supply (kWh) *
        </Label>
        <Input
          id="totalSupply"
          type="number"
          value={formData.totalSupply}
          onChange={(e) => setFormData(prev => ({ ...prev, totalSupply: parseInt(e.target.value) || 0 }))}
          placeholder="10000"
          className={errors.totalSupply ? 'border-red-500' : ''}
        />
        {errors.totalSupply && (
          <p className="text-red-500 text-sm mt-1">{errors.totalSupply}</p>
        )}
      </div>

      <div>
        <Label htmlFor="minimumBid" className="text-base font-medium">
          Minimum Bid ($/kWh) *
        </Label>
        <Input
          id="minimumBid"
          type="number"
          step="0.001"
          value={formData.minimumBid}
          onChange={(e) => setFormData(prev => ({ ...prev, minimumBid: parseFloat(e.target.value) || 0 }))}
          placeholder="0.045"
          className={errors.minimumBid ? 'border-red-500' : ''}
        />
        {errors.minimumBid && (
          <p className="text-red-500 text-sm mt-1">{errors.minimumBid}</p>
        )}
      </div>

      <div>
        <Label htmlFor="duration" className="text-base font-medium">
          Auction Duration (hours) *
        </Label>
        <Input
          id="duration"
          type="number"
          value={formData.duration}
          onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
          placeholder="24"
          className={errors.duration ? 'border-red-500' : ''}
        />
        {errors.duration && (
          <p className="text-red-500 text-sm mt-1">{errors.duration}</p>
        )}
        <p className="text-sm text-secondary-500 mt-1">
          Recommended: 24-72 hours for optimal bidding activity
        </p>
      </div>

      {/* Estimated Values */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Estimated Auction Value</h4>
        <div className="text-sm text-blue-800">
          <p>Total Supply: {formData.totalSupply.toLocaleString()} kWh</p>
          <p>Minimum Value: ${(formData.totalSupply * formData.minimumBid).toFixed(2)}</p>
          <p>Duration: {formData.duration} hours</p>
        </div>
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div>
        <h3 className="text-lg font-semibold text-primary-500 mb-4">
          Location & Certifications
        </h3>
      </div>

      <div>
        <Label htmlFor="location" className="text-base font-medium">
          Location *
        </Label>
        <Input
          id="location"
          value={formData.location}
          onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
          placeholder="e.g., Austin, TX"
          className={errors.location ? 'border-red-500' : ''}
        />
        {errors.location && (
          <p className="text-red-500 text-sm mt-1">{errors.location}</p>
        )}
      </div>

      <div>
        <Label className="text-base font-medium mb-3 block">
          Certifications
        </Label>
        
        {/* Current Certifications */}
        {formData.certifications.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {formData.certifications.map((cert) => (
              <Badge key={cert} variant="secondary" className="flex items-center space-x-1">
                <span>{cert}</span>
                <button
                  type="button"
                  onClick={() => removeCertification(cert)}
                  className="ml-1 hover:text-red-600"
                >
                  <XMarkIcon className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Add Common Certifications */}
        <div className="space-y-2 mb-3">
          <p className="text-sm text-secondary-500">Common certifications:</p>
          <div className="flex flex-wrap gap-2">
            {commonCertifications
              .filter(cert => !formData.certifications.includes(cert))
              .map((cert) => (
                <Button
                  key={cert}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addCertification(cert)}
                  className="text-xs"
                >
                  <PlusIcon className="h-3 w-3 mr-1" />
                  {cert}
                </Button>
              ))}
          </div>
        </div>

        {/* Custom Certification */}
        <div className="flex space-x-2">
          <Input
            value={newCertification}
            onChange={(e) => setNewCertification(e.target.value)}
            placeholder="Add custom certification..."
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addCertification(newCertification);
              }
            }}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => addCertification(newCertification)}
            disabled={!newCertification.trim()}
          >
            Add
          </Button>
        </div>
      </div>

      {/* Preview */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="font-medium text-primary-500 mb-3">Auction Preview</h4>
        <div className="space-y-2 text-sm">
          <p><span className="font-medium">Title:</span> {formData.title}</p>
          <p><span className="font-medium">Type:</span> {energyTypes.find(t => t.value === formData.energyType)?.label}</p>
          <p><span className="font-medium">Supply:</span> {formData.totalSupply.toLocaleString()} kWh</p>
          <p><span className="font-medium">Min Bid:</span> ${formData.minimumBid.toFixed(3)}/kWh</p>
          <p><span className="font-medium">Duration:</span> {formData.duration} hours</p>
          <p><span className="font-medium">Location:</span> {formData.location}</p>
        </div>
      </div>
    </motion.div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3].map((stepNumber) => (
          <div key={stepNumber} className="flex items-center">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
              ${step >= stepNumber 
                ? 'bg-accent-500 text-white' 
                : 'bg-gray-200 text-gray-600'}
            `}>
              {stepNumber}
            </div>
            {stepNumber < 3 && (
              <div className={`
                w-16 h-1 mx-2
                ${step > stepNumber ? 'bg-accent-500' : 'bg-gray-200'}
              `} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="min-h-96">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6 border-t border-gray-200">
        <Button
          type="button"
          variant="outline"
          onClick={handlePrevious}
          disabled={step === 1}
        >
          Previous
        </Button>

        {step < 3 ? (
          <Button
            type="button"
            onClick={handleNext}
            className="btn-accent"
          >
            Next
          </Button>
        ) : (
          <Button
            type="submit"
            disabled={loading}
            className="btn-accent"
          >
            {loading ? 'Creating Auction...' : 'Create Auction'}
          </Button>
        )}
      </div>
    </form>
  );
}