import React from 'react'

const page = () => {
  return (
    <div>
        <h1>About Us</h1><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/mr.jfif" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4"><h1></h1>
    <blockquote>
      <p className="text-lg font-medium">
        “MrBeast, real name Jimmy Donaldson, is the world's most popular YouTuber, famous for massive stunts, large cash giveaways, elaborate challenges, and philanthropy, building a media empire including Feastables snacks and Beast Philanthropy, known for high-production content that consistently breaks records and inspires millions, all while navigating personal health challenges like Crohn's diseas.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        <h2>MrBeast</h2>
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        <h3>YouTuber & Philanthropist</h3>
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page