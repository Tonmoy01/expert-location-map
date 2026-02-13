import { useRef, useEffect, useState, useCallback } from 'react';
import { BadgeCheck, Search, Star, X } from 'lucide-react';
import {
  Map,
  MapMarker,
  MarkerContent,
  MarkerPopup,
  type MapRef,
} from '../../components/ui/map';

type TagColor = 'red' | 'blue' | 'purple' | 'teal';

const tagColorClasses: Record<TagColor, string> = {
  red: 'bg-red-50 text-red-600',
  blue: 'bg-blue-50 text-blue-600',
  purple: 'bg-purple-50 text-purple-600',
  teal: 'bg-teal-50 text-teal-600',
};

const experts = [
  {
    id: 1,
    lng: -73.9857,
    lat: 40.7484,
    avatar: 'https://i.pravatar.cc/80?img=32',
    name: 'Dr. Min-Jae Kim, ISA, ASA',
    verified: true,
    bio: 'With 15 years of experience in Decorative Arts and Fine Art appraisal, I specialize in providing accurate valuations for insurance, estate, and donation purposes.',
    tags: [
      { label: 'Fine Art', color: 'red' as TagColor },
      { label: 'Books', color: 'blue' as TagColor },
      { label: 'Collectibles', color: 'purple' as TagColor },
      { label: 'History', color: 'teal' as TagColor },
    ],
    rating: 5.0,
    reviews: '1k+',
    price: 150,
  },
  {
    id: 2,
    lng: -73.9654,
    lat: 40.7829,
    avatar: 'https://i.pravatar.cc/80?img=47',
    name: 'Sarah Chen, GG, FGA',
    verified: true,
    bio: 'Certified gemologist specializing in colored stones and estate jewelry appraisals. Trusted by auction houses and private collectors across the tri-state area.',
    tags: [
      { label: 'Jewelry', color: 'purple' as TagColor },
      { label: 'Gemstones', color: 'teal' as TagColor },
      { label: 'Collectibles', color: 'blue' as TagColor },
    ],
    rating: 4.8,
    reviews: '500+',
    price: 200,
  },
  {
    id: 3,
    lng: -73.9855,
    lat: 40.758,
    avatar: 'https://i.pravatar.cc/80?img=11',
    name: "James O'Brien, AAA",
    verified: false,
    bio: 'Specializing in American and European antique furniture with over 20 years of hands-on experience in restoration, authentication, and market valuation.',
    tags: [
      { label: 'Antiques', color: 'red' as TagColor },
      { label: 'Furniture', color: 'blue' as TagColor },
    ],
    rating: 4.5,
    reviews: '200+',
    price: 120,
  },
  {
    id: 4,
    lng: 90.0004,
    lat: 23.8611,
    avatar: 'https://i.pravatar.cc/80?img=11',
    name: 'Tonmoy Khan, AAA',
    verified: false,
    bio: 'Specializing in American and European antique furniture with over 20 years of hands-on experience in restoration, authentication, and market valuation.',
    tags: [
      { label: 'Antiques', color: 'red' as TagColor },
      { label: 'Furniture', color: 'blue' as TagColor },
    ],
    rating: 4.5,
    reviews: '200+',
    price: 120,
  },
];

export function MarkersExample() {
  const mapRef = useRef<MapRef>(null);
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  const filtered = query.trim()
    ? experts.filter(
        (e) =>
          e.name.toLowerCase().includes(query.toLowerCase()) ||
          e.tags.some((t) =>
            t.label.toLowerCase().includes(query.toLowerCase()),
          ),
      )
    : [];

  const handleSelect = useCallback((expert: (typeof experts)[0]) => {
    setQuery('');
    setShowResults(false);
    mapRef.current?.flyTo({
      center: [expert.lng, expert.lat],
      zoom: 15,
      duration: 1200,
    });
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const darkenLabels = () => {
      for (const layer of map.getStyle().layers) {
        if (layer.type === 'symbol' && layer.layout?.['text-field']) {
          map.setPaintProperty(layer.id, 'text-color', '#333333');
          map.setPaintProperty(layer.id, 'text-halo-color', '#ffffff');
          map.setPaintProperty(layer.id, 'text-halo-width', 1.5);
        }
      }
    };

    if (map.isStyleLoaded()) {
      darkenLabels();
    }
    map.on('styledata', darkenLabels);
    return () => {
      map.off('styledata', darkenLabels);
    };
  }, []);

  return (
    <div className='h-dvh w-full relative'>
      {/* Search input */}
      <div className='absolute top-4 left-4 z-20 w-72'>
        <div className='relative'>
          <Search className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400' />
          <input
            type='text'
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => query.trim() && setShowResults(true)}
            placeholder='Search experts...'
            className='w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-9 text-sm shadow-md outline-none placeholder:text-gray-400 focus:border-gray-300 focus:ring-1 focus:ring-gray-300'
          />
          {query && (
            <button
              type='button'
              onClick={() => {
                setQuery('');
                setShowResults(false);
              }}
              className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
            >
              <X className='size-4' />
            </button>
          )}
        </div>

        {/* Results dropdown */}
        {showResults && query.trim() && (
          <div className='mt-1 rounded-lg border border-gray-200 bg-white shadow-lg overflow-hidden'>
            {filtered.length === 0 ? (
              <p className='px-4 py-3 text-sm text-gray-500'>
                No experts found
              </p>
            ) : (
              filtered.map((expert) => (
                <button
                  key={expert.id}
                  type='button'
                  onClick={() => handleSelect(expert)}
                  className='flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-gray-50 transition-colors'
                >
                  <img
                    src={expert.avatar}
                    alt={expert.name}
                    className='size-8 rounded-full object-cover shrink-0'
                  />
                  <div className='min-w-0'>
                    <p className='text-sm font-medium text-gray-900 truncate'>
                      {expert.name}
                    </p>
                    <p className='text-xs text-gray-500 truncate'>
                      {expert.tags.map((t) => t.label).join(', ')}
                    </p>
                  </div>
                  <div className='ml-auto flex items-center gap-0.5 shrink-0'>
                    <Star className='size-3 fill-gray-900 text-gray-900' />
                    <span className='text-xs font-medium'>
                      {expert.rating.toFixed(1)}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <Map ref={mapRef} center={[-73.98, 40.76]} zoom={12}>
        {experts.map((expert) => (
          <MapMarker
            key={expert.id}
            longitude={expert.lng}
            latitude={expert.lat}
            anchor='bottom'
            onClick={() => {
              const map = mapRef.current;
              if (map && map.getZoom() < 14) {
                map.flyTo({
                  center: [expert.lng, expert.lat],
                  zoom: 15,
                  duration: 800,
                });
              }
            }}
          >
            <MarkerContent>
              <div className='flex flex-col items-center'>
                {/* Bubble + pointer */}
                <div className='flex flex-col items-center'>
                  <div className='rounded-full bg-white px-2.5 py-1.5 shadow-md flex items-center gap-1.5'>
                    <div className='size-6 rounded-full bg-red-500 flex items-center justify-center'>
                      <Star className='size-3.5 fill-white text-white' />
                    </div>
                    <span className='text-sm font-semibold text-gray-900'>
                      {expert.rating.toFixed(1)}
                    </span>
                  </div>
                  <svg
                    width='12'
                    height='8'
                    viewBox='0 0 12 8'
                    className='-mt-px drop-shadow-sm'
                  >
                    <path d='M6 8L0 0H12L6 8Z' fill='white' />
                  </svg>
                </div>
                {/* Name label */}
                <div className='text-xs font-semibold text-gray-900 mt-0.5 [text-shadow:0_0_4px_white,0_0_4px_white]'>
                  {expert.name.split(',')[0]}
                </div>
              </div>
            </MarkerContent>
            <MarkerPopup className='w-72 p-0'>
              <div className='space-y-3 p-2.5'>
                {/* Header: Avatar + Name */}
                <div className='flex items-center gap-3'>
                  <img
                    src={expert.avatar}
                    alt={expert.name}
                    className='size-12 rounded-full object-cover shrink-0'
                  />
                  <h3 className='text-sm font-semibold text-gray-900 leading-tight'>
                    {expert.name}
                    {expert.verified && (
                      <BadgeCheck className='inline-block ml-1 size-4 text-blue-500 align-text-bottom' />
                    )}
                  </h3>
                </div>

                {/* Bio */}
                <p className='text-xs text-gray-500 leading-relaxed line-clamp-3'>
                  {expert.bio}
                </p>

                {/* Tags */}
                <div className='flex flex-wrap gap-1.5'>
                  {expert.tags.map((tag) => (
                    <span
                      key={tag.label}
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${tagColorClasses[tag.color]}`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>

                {/* Rating + Price */}
                <div className='flex items-center justify-between pt-1'>
                  <div className='flex items-center gap-1'>
                    <Star className='size-4 fill-gray-900 text-gray-900' />
                    <span className='text-sm font-semibold text-gray-900'>
                      {expert.rating.toFixed(1)}
                    </span>
                    <span className='text-xs text-gray-400'>
                      ({expert.reviews})
                    </span>
                  </div>
                  <span className='text-sm text-gray-500'>
                    From{' '}
                    <span className='font-semibold text-gray-900'>
                      ${expert.price}
                    </span>
                    /pc
                  </span>
                </div>
              </div>
            </MarkerPopup>
          </MapMarker>
        ))}
      </Map>
    </div>
  );
}
