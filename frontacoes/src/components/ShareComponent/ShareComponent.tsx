import type { ShareRequestProps } from '../../interfaces/ShareRequestProps';
const ShareComponent: React.FC<ShareRequestProps> = ({symbol}) => {
    const [share, setShareData] = useState<any|null>(null);
    const [loading, setLoading] = useState<boolean|null>(true);
    const [error, setError] = useState<string|null>(null);
    
};
export default ShareComponent;