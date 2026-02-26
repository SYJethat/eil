export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden ">
      {/* Decorative background with animated particles */}
      <div className="absolute inset-0 backdrop-opacity-90">

        {/* Video Player */}
        <div className="max-w-full mx-auto">
          <div className="relative  overflow-hidden ">
            <video

              autoPlay
              muted
              loop
              className="w-full h-auto"
              poster="/placeholder.jpg"
            >
              <source src="/Video Project.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <p className="mt-4 text-white/80 text-lg">Watch our journey of 60 years of excellence</p>
        </div>
      </div>
    </section>
  )
}
