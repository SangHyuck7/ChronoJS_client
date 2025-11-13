import Carousel from "@/components/common/Carousel";
export default function Home() {
  return (
    <main className="bg-gray min-h-[calc(100vh-80px)]">
      <div className="w-full px-[10%] pt-5">
        <Carousel
          title="How to Use"
          firstGroupCount={3}
          images={[
            "arrow-left.png",
            "arrow-right.png",
            "direction-arrow.png",
            "logo.png",
          ]}
        />
      </div>
    </main>
  );
}
