import React from 'react';
import { NEWS_ARTICLES } from '../constants';
import { Calendar, User } from 'lucide-react';

const NewsPage: React.FC = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">News & Insights</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mt-4 text-brand-gray">
            Stay updated with the latest developments at BargeeFarms and in the agritech industry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {NEWS_ARTICLES.map((article) => (
            <div key={article.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
              <img src={article.imageUrl} alt={article.title} className="w-full h-56 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-brand-dark mb-3">{article.title}</h3>
                <div className="flex items-center text-sm text-brand-gray mb-4 space-x-4">
                    <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2"/>
                        <span>{article.date}</span>
                    </div>
                     <div className="flex items-center">
                        <User className="w-4 h-4 mr-2"/>
                        <span>{article.author}</span>
                    </div>
                </div>
                <p className="text-brand-gray flex-grow">{article.excerpt}</p>
                <a href="#" className="mt-4 text-brand-green font-semibold hover:text-brand-dark-green transition-colors">
                  Read More &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
