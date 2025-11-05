
import React from 'react';

interface FooterProps {
  author: string;
}

const Footer: React.FC<FooterProps> = ({ author }) => {
  return (
    <footer className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-400">&copy; {new Date().getFullYear()} {author}. All rights reserved.</p>
        <p className="mt-2 text-sm text-slate-500">
          본 보고서는 웹사이트 형식으로 제작된 학술 자료입니다.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
