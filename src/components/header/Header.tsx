import { memo } from 'react';
import uzumIcon from '../../assets/header/Link → SVG.svg';
import katalog from '../../assets/header/div.catalog-icon.svg';
import src from '../../assets/header/src.svg';
import like from '../../assets/header/SVG.svg';
import card from '../../assets/header/SVG (1).svg';
import { NavLink } from 'react-router-dom';


const Header = () => {
  return (


    
    <div className="Header container mt-8">
      <div className="flex items-center justify-center gap-5">
        <div>
          <NavLink to={'/'}>
            <img src={uzumIcon} alt="" />
          </NavLink>
          
        </div>
        <div className=" flex items-center justify-center gap-1 rounded-[5px] w-[120px] h-[40px] bg-[#F0F0FF]">
          <img src={katalog} alt="" />
          <h2 className="text-[#5252db]">Katalog</h2>
        </div>
        <div className="border border-[#999] w-[528px] h-[40px]  flex items-center ">
          <input className="  w-[450px] h-[40px]" type="text" />
          <div className="bg-[#F0F0FF] w-[79px] h-[37px] flex items-center justify-center">
            <img src={src} alt="" />
          </div>
        </div>

        <div className="flex gap-2">
          <NavLink to="/saralanganlar" className="flex items-center gap-2">
            <img src={like} alt="" />
            <h2>Saralanganlar</h2>
          </NavLink>
        </div>

        <div className="flex gap-2">
          <NavLink to='savat'  className='flex items-center gap-2' >
            <img src={card} alt="" />
            <h2>Savat</h2>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default memo(Header);
