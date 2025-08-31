import { SearchBar } from '@/components/search-bar';

export default function Home() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <img 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat h-[100dvh] w-[100vw] object-cover"
        src="./nasa-unsplash.jpg"
        alt="Earth from space"
      />
      <div className="flex justify-center">
        <SearchBar />
      </div>
    </div>
  );
}
