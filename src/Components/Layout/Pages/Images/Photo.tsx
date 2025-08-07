import type { FC } from 'react';
import './Gallery'

interface ImagesProps {
  data: {
    src: string;
    title: string;
    description: string;
  }[];
  onClick: (index: number) => void;
}

const Photo: FC<ImagesProps> = ({ data, onClick }) => {
  return (
    <div className='images-container'>
      {data.map((slide, index) => (
        <div
          onClick={() => onClick(index)}
          key={index}
          className='image'
        >
          <img src={slide.src} alt={slide.description} />
        </div>
      ))}
    </div>
  );
};


export default Photo;