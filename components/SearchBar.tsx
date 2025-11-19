'use client';

import { Search, MapPin, Filter, X } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { czechCities } from '@/lib/cities-data';

const categories = [
  'Erotic Massages',
  'Girls for Sex',
  'Online Sex',
  'Private',
  'Businesses',
  'BDSM',
];

const regions = [
  'Prague',
  'Central Bohemia',
  'South Bohemia',
  'Pilsen Region',
  'Karlovy Vary Region',
  'Ústí Region',
  'Liberec Region',
  'Hradec Králové Region',
  'Pardubice Region',
  'Highlands',
  'South Moravia',
  'Olomouc Region',
  'Zlín Region',
  'Moravian-Silesian',
];

// Popular practices/services for each page
const popularPractices = {
  home: [
    'Classic sex', 'Oral sex', 'Anal sex', '69', 'French kiss',
    'Striptease', 'Massage', 'Happy ending', 'Body to body', 'Girlfriend experience',
    'Tantra', 'Squirting', 'Fisting', 'BDSM'
  ],
  escort: [
    'Classic sex', 'Oral sex', 'Anal sex', '69', 'French kiss',
    'Striptease', 'Girlfriend experience', 'Squirting', 'Fisting',
    'Cum on body', 'Role play', 'Foot fetish', 'Toys', 'Double penetration'
  ],
  masaze: [
    'Classic massage', 'Erotic massage', 'Tantra', 'Body to body',
    'Nuru massage', 'Happy ending', 'Prostate massage', 'Thai massage',
    '4 hands massage', 'Lingam massage', 'Yoni massage', 'Couples massage'
  ],
  'online-sex': [
    'Webcam show', 'Video chat', 'Sexting', 'Dick rating',
    'Custom content', 'Joi', 'Role play', 'Virtual girlfriend',
    'Live stream', 'Private show', 'Feet content', 'Cosplay'
  ],
  podniky: [
    'Erotic massages', 'Escort', 'BDSM', 'Striptease',
    'Private', 'VIP packages', 'Couples massages', 'Relax zone'
  ]
};

interface SearchBarProps {
  pageType?: string;
}

export default function SearchBar({ pageType = 'home' }: SearchBarProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPractices, setSelectedPractices] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showPracticesModal, setShowPracticesModal] = useState(false);
  const [showDetailedFilters, setShowDetailedFilters] = useState(false);

  // Detailed filters state
  const [hairColor, setHairColor] = useState('');
  // eyeColor removed - 0% data in database
  const [breastSize, setBreastSize] = useState('');
  const [bodyType, setBodyType] = useState('');
  const [ethnicity, setEthnicity] = useState('');
  const [tattoo, setTattoo] = useState('');
  const [piercing, setPiercing] = useState('');
  const [ageRange, setAgeRange] = useState({ min: 18, max: 50 });
  const [heightRange, setHeightRange] = useState({ min: 150, max: 190 });
  const [weightRange, setWeightRange] = useState({ min: 45, max: 90 });

  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const togglePractice = (practice: string) => {
    if (selectedPractices.includes(practice)) {
      setSelectedPractices(selectedPractices.filter(p => p !== practice));
    } else {
      setSelectedPractices([...selectedPractices, practice]);
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();

    // Map pageType to category (for API filtering)
    const pageTypeToCategory: { [key: string]: string } = {
      'escort': 'HOLKY_NA_SEX',
      'holky-na-sex': 'HOLKY_NA_SEX',
      'masaze': 'EROTICKE_MASERKY',
      'eroticke-masaze': 'EROTICKE_MASERKY',
      'bdsm': 'DOMINA',
      'online-sex': 'DIGITALNI_SLUZBY',
      'podniky': 'EROTICKE_PODNIKY',
    };

    // Add category based on pageType
    if (pageType && pageType !== 'home' && pageTypeToCategory[pageType]) {
      params.set('category', pageTypeToCategory[pageType]);
    }

    // Add city filter
    if (selectedCity) params.set('city', selectedCity);
    if (selectedRegion && !selectedCity) params.set('region', selectedRegion);

    // Add practices/services
    if (selectedPractices.length > 0) {
      params.set('services', selectedPractices.join(','));
    }

    // Add detailed filters
    if (hairColor) params.set('hairColor', hairColor);
    // eyeColor removed - 0% data in database
    if (breastSize) params.set('breastSize', breastSize);
    if (bodyType) params.set('bodyType', bodyType);
    if (ethnicity) params.set('ethnicity', ethnicity);
    if (tattoo) params.set('tattoo', tattoo);
    if (piercing) params.set('piercing', piercing);

    // Add age range (only if changed from default)
    if (ageRange.min !== 18 || ageRange.max !== 50) {
      params.set('ageMin', ageRange.min.toString());
      params.set('ageMax', ageRange.max.toString());
    }

    // Add height range (only if changed from default)
    if (heightRange.min !== 150 || heightRange.max !== 190) {
      params.set('heightMin', heightRange.min.toString());
      params.set('heightMax', heightRange.max.toString());
    }

    // Add weight range (only if changed from default)
    if (weightRange.min !== 45 || weightRange.max !== 90) {
      params.set('weightMin', weightRange.min.toString());
      params.set('weightMax', weightRange.max.toString());
    }

    // Navigate to search results
    router.push(`/search?${params.toString()}`);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPractices([]);
    setSelectedRegion('');
    setSelectedCity('');
    setSearchQuery('');
    setHairColor('');
    // eyeColor removed - 0% data in database
    setBreastSize('');
    setBodyType('');
    setEthnicity('');
    setTattoo('');
    setPiercing('');
    setAgeRange({ min: 18, max: 50 });
    setHeightRange({ min: 150, max: 190 });
    setWeightRange({ min: 45, max: 90 });
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Main Search Bar - 3 fields like banging.cz */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity"></div>

        <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-xl p-2">
          <div className="flex flex-col md:flex-row gap-2">
            {/* Kraj/Město dropdown */}
            <div className="flex-1 relative">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-6 py-4 bg-white border-2 border-gray-200 rounded-2xl text-gray-700 font-semibold outline-none hover:border-primary-300 focus:border-primary-500 transition-all cursor-pointer appearance-none"
              >
                <option value="">All Czech Republic</option>
                <optgroup label="Regions">
                  {regions.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Cities">
                  {czechCities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </optgroup>
              </select>
              <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            {/* Praktiky button/modal */}
            <button
              onClick={() => setShowPracticesModal(!showPracticesModal)}
              className={`flex-1 px-6 py-4 rounded-2xl font-semibold transition-all text-left relative ${
                selectedPractices.length > 0
                  ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-primary-300'
              }`}
            >
              <span>
                {selectedPractices.length > 0
                  ? `${selectedPractices.length} ${selectedPractices.length === 1 ? 'service' : 'services'}`
                  : 'Services'}
              </span>
              <Filter className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5" />
            </button>

            {/* Detailed Filters button */}
            <button
              onClick={() => setShowDetailedFilters(!showDetailedFilters)}
              className={`flex-1 px-6 py-4 rounded-2xl font-semibold transition-all text-left relative ${
                hairColor || breastSize || bodyType || ethnicity || tattoo || piercing || ageRange.min !== 18 || ageRange.max !== 50 || heightRange.min !== 150 || heightRange.max !== 190
                  ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-primary-300'
              }`}
            >
              <span>Filters</span>
              <Filter className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5" />
            </button>

            {/* Search button */}
            <button
              onClick={handleSearch}
              className="relative overflow-hidden bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:shadow-2xl hover:shadow-primary-500/50"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Search className="w-5 h-5" />
                Search
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Practices Modal */}
      {showPracticesModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={() => setShowPracticesModal(false)}>
          <div className="bg-white rounded-3xl p-8 max-w-3xl w-full my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Select Services</h3>
              <button
                onClick={() => setShowPracticesModal(false)}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {(popularPractices[pageType as keyof typeof popularPractices] || popularPractices.home).map((practice, index) => (
                <label
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                    selectedPractices.includes(practice)
                      ? 'bg-gradient-to-r from-primary-50 to-pink-50 border-2 border-primary-300'
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedPractices.includes(practice)}
                    onChange={() => togglePractice(practice)}
                    className="w-5 h-5 text-primary-500 rounded border-gray-300 focus:ring-primary-500"
                  />
                  <span className="text-sm font-medium text-gray-700">{practice}</span>
                </label>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setSelectedPractices([])}
                className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-all"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowPracticesModal(false)}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Filters Modal */}
      {showDetailedFilters && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={() => setShowDetailedFilters(false)}>
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Detailed Filters</h3>
              <button
                onClick={() => setShowDetailedFilters(false)}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Hair Color */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Hair Color</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {['Blonde', 'Brown', 'Black', 'Red', 'Other'].map((color) => (
                    <button
                      key={color}
                      onClick={() => setHairColor(hairColor === color ? '' : color)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        hairColor === color
                          ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Eye Color - REMOVED: 0% data in database */}

              {/* Breast Size */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Breast Size</label>
                <div className="grid grid-cols-4 gap-2">
                  {['1', '2', '3', '4'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setBreastSize(breastSize === size ? '' : size)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        breastSize === size
                          ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Body Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Body Type</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {['Slim', 'Athletic', 'Average', 'Curvy', 'Plus size'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setBodyType(bodyType === type ? '' : type)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        bodyType === type
                          ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ethnicity */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Nationality/Ethnicity</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {['Czech', 'Slovak', 'Polish', 'Ukrainian', 'Russian', 'Asian', 'Latina', 'African', 'Other'].map((eth) => (
                    <button
                      key={eth}
                      onClick={() => setEthnicity(ethnicity === eth ? '' : eth)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        ethnicity === eth
                          ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {eth}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tattoo */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Tattoo</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Yes', 'No', 'Small'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setTattoo(tattoo === opt ? '' : opt)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        tattoo === opt
                          ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Piercing */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Piercing</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Yes', 'No', 'Ears only'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setPiercing(piercing === opt ? '' : opt)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        piercing === opt
                          ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Age Range */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Age: {ageRange.min} - {ageRange.max} years
                </label>
                <div className="flex gap-4">
                  <input
                    type="range"
                    min="18"
                    max="50"
                    value={ageRange.min}
                    onChange={(e) => setAgeRange({ ...ageRange, min: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <input
                    type="range"
                    min="18"
                    max="50"
                    value={ageRange.max}
                    onChange={(e) => setAgeRange({ ...ageRange, max: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Height Range */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Height: {heightRange.min} - {heightRange.max} cm
                </label>
                <div className="flex gap-4">
                  <input
                    type="range"
                    min="150"
                    max="190"
                    value={heightRange.min}
                    onChange={(e) => setHeightRange({ ...heightRange, min: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <input
                    type="range"
                    min="150"
                    max="190"
                    value={heightRange.max}
                    onChange={(e) => setHeightRange({ ...heightRange, max: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Weight Range */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Weight: {weightRange.min} - {weightRange.max} kg
                </label>
                <div className="flex gap-4">
                  <input
                    type="range"
                    min="45"
                    max="90"
                    value={weightRange.min}
                    onChange={(e) => setWeightRange({ ...weightRange, min: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <input
                    type="range"
                    min="45"
                    max="90"
                    value={weightRange.max}
                    onChange={(e) => setWeightRange({ ...weightRange, max: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setHairColor('');
                  setBreastSize('');
                  setBodyType('');
                  setEthnicity('');
                  setTattoo('');
                  setPiercing('');
                  setAgeRange({ min: 18, max: 50 });
                  setHeightRange({ min: 150, max: 190 });
                  setWeightRange({ min: 45, max: 90 });
                }}
                className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-all"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowDetailedFilters(false)}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters Panel */}
      {showFilters && (
        <div className="mt-4 relative group/panel">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 rounded-3xl opacity-10 blur-xl"></div>
          <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-pink-500 flex items-center justify-center">
                    <Filter className="w-4 h-4 text-white" />
                  </span>
                  Service Categories
                </h3>
              </div>
              {selectedCategories.length > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-500 hover:text-pink-500 flex items-center gap-1 font-semibold transition-colors"
                >
                  <X className="w-4 h-4" />
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => toggleCategory(category)}
                  className={`relative overflow-hidden px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    selectedCategories.includes(category)
                      ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white shadow-lg shadow-primary-500/30'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {(selectedCategories.length > 0 || selectedCity || selectedRegion) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedRegion && (
            <span className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-50 to-pink-50 text-gray-700 px-4 py-2 rounded-full text-sm font-medium border border-primary-200 hover:border-primary-300 transition-all">
              <MapPin className="w-4 h-4 text-primary-500" />
              {selectedRegion}
              <button onClick={() => setSelectedRegion('')} className="hover:rotate-90 transition-transform">
                <X className="w-4 h-4 text-primary-500 hover:text-pink-500" />
              </button>
            </span>
          )}
          {selectedCity && (
            <span className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-50 to-pink-50 text-gray-700 px-4 py-2 rounded-full text-sm font-medium border border-primary-200 hover:border-primary-300 transition-all">
              <MapPin className="w-4 h-4 text-primary-500" />
              {selectedCity}
              <button onClick={() => setSelectedCity('')} className="hover:rotate-90 transition-transform">
                <X className="w-4 h-4 text-primary-500 hover:text-pink-500" />
              </button>
            </span>
          )}
          {selectedCategories.map((category) => (
            <span
              key={category}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-50 to-pink-50 text-gray-700 px-4 py-2 rounded-full text-sm font-medium border border-primary-200 hover:border-primary-300 transition-all"
            >
              {category}
              <button onClick={() => toggleCategory(category)} className="hover:rotate-90 transition-transform">
                <X className="w-4 h-4 text-primary-500 hover:text-pink-500" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
