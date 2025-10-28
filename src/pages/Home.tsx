import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="space-y-8">
      <div className="text-center py-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary via-emerald-500 to-primary">
          Welcome to IlmVerse
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Your gateway to the ocean of Islamic knowledge. Read, listen, and search the Qur'an and Hadith with ease.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <FeatureCard
          title="Explore the Holy Qur'an"
          description="Dive into the 114 Surahs of the Qur'an. Read the Arabic text, listen to beautiful recitations, and understand the meanings with English translations."
          link="/quran"
          linkText="Go to Qur'an"
        />
        <FeatureCard
          title="Study the Hadith"
          description="Browse through major Hadith collections like Sahih al-Bukhari, Sahih Muslim, and more. Gain wisdom from the sayings and actions of the Prophet Muhammad (ﷺ)."
          link="/hadith"
          linkText="Go to Hadith"
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ title, description, link, linkText }: { title: string, description: string, link: string, linkText: string }) => (
  <div className="bg-card p-6 rounded-lg border flex flex-col">
    <h2 className="text-2xl font-semibold text-card-foreground">{title}</h2>
    <p className="mt-2 text-muted-foreground flex-grow">{description}</p>
    <Link to={link} className="mt-6 text-primary font-semibold inline-flex items-center group">
      {linkText}
      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  </div>
)

export default Home;
