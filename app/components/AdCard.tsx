export interface AdCardProps {
  ad: {
    title: string;
    description: string;
    link: string;
  };
}

const AdCard: React.FC<AdCardProps> = ({ ad }) => {
  return (
    
    <div className="border border-gray-300 rounded-lg mb-4 bg-gray-50 hover:bg-gray-100 transition">
        <a href={ad.link} target="_blank" rel="noopener noreferrer" className="text-gray-500 underline-offset-0 block p-4 hover:underline">
            <span className="text-xs text-gray-500 mb-1 block">Ad</span>
            <span className="text-blue-700 text-lg font-semibold">
                {ad.title}
            </span>
            <p className="text-gray-700">{ad.description}</p>
        </a>
    </div>
  );
};

export default AdCard;
