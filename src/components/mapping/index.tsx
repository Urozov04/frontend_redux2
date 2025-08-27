import { memo, type FC } from "react";
import type { IProduct } from "../../types";
import { AiOutlineHeart } from "react-icons/ai";
import { toggleLike } from "../../lib/features/likeSlice";
import { useDispatch } from "react-redux";

interface Props {
  data: IProduct[] | null;
}

const Mappin: FC<Props> = ({ data }) => {
  const dispatch = useDispatch()
  return (
    <div className="flex flex-wrap justify-center gap-6 p-4">
      {data?.map((product: IProduct) => (
        <div
          key={product.id}
          className="w-[240px] bg-white rounded-xl shadow hover:shadow-lg transition-all  border-gray-200 flex flex-col"
        >
          <div className="w-[240px] h-[300px] relative flex items-center justify-center overflow-hidden rounded-t-xl">
            <img
              className="h-full   object-contain w-[300px] transition-transform duration-300 ease-in-out hover:scale-105 bg-[#f5f5f5]"
              src={product.thumbnail}
              alt={product.title}
            />
            <button className="absolute top-2 right-2 bg-white rounded-full p-1 shadow hover:scale-110 transition">
              <AiOutlineHeart className="text-gray-500 text-xl" onClick={() => dispatch(toggleLike(product))} />
            </button>
          </div>

          <div className="flex flex-col flex-1 p-3">
            <h2 className="text-[15px] font-medium line-clamp-2 min-h-[38px]">
              {product.title}
            </h2>

            <div className="mt-2">
              <p className="text-[#7000ff]  text-[18px]">{product.price} $</p>
              <p className="text-gray-400 text-sm line-through">
                {Math.round(product.price / (1 - product.discountPercentage / 100))} $
              </p>
              <p className="bg-yellow-300 text-xs px-2 py-0.5 rounded inline-block mt-1">
                {product.discountPercentage} % chegirma
              </p>
            </div>

            <p className="text-gray-500 text-sm mt-1">⭐ {product.rating}</p>

            <button className="mt-auto bg-[#7000FF] hover:bg-[#6f00ffc7] text-white font-medium py-2 px-3 rounded-lg transition">
              Savatga
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default memo(Mappin);
