import WeatherCard from "@/components/WeatherCard";

export default function WeatherPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <WeatherCard />
      </div>
    </div>
  );
}