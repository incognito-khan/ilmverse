import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Quran from './pages/Quran';
import Surah from './pages/Surah';
import Hadith from './pages/Hadith';
import HadithBook from './pages/HadithBook';
import Search from './pages/Search';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quran" element={<Quran />} />
        <Route path="/quran/:surahNumber" element={<Surah />} />
        <Route path="/hadith" element={<Hadith />} />
        <Route path="/hadith/:bookSlug" element={<HadithBook />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </Layout>
  );
}

export default App;
