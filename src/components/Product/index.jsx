import { useState, useEffect } from "react";

import productsApi from "apis/products";
import { PageNotFound, PageLoader } from "components/commons";
import AddToCart from "components/commons/AddToCart";
import { LeftArrow } from "neetoicons";
import { Typography } from "neetoui";
import { append, isNotNil } from "ramda";
import { useParams, useHistory } from "react-router-dom";

import Carousel from "./Carousel";

const Product = () => {
  const history = useHistory();
  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const { slug } = useParams();
  const [isError, setIsError] = useState(false);
  const fetchProduct = async () => {
    try {
      const response = await productsApi.show(slug);
      setProduct(response);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);
  if (isError) return <PageNotFound />;

  if (isLoading) return <PageLoader />;

  const {
    name,
    description,
    mrp,
    offerPrice,
    imageUrls,
    imageUrl,
    availableQuantity,
  } = product;

  const totalDiscounts = mrp - offerPrice;
  const discountPercentage = ((totalDiscounts / mrp) * 100).toFixed(1);

  return (
    <div className="px-6 pb-6">
      <div className="m-2">
        <div className="flex items-center">
          <LeftArrow
            className="hover:neeto-ui-bg-gray-400 neeto-ui-rounded-full mr-6"
            onClick={history.goBack}
          />
          <Typography style="h1" weight="semibold">
            {name}
          </Typography>
        </div>
        <hr className="neeto-ui-bg-black h-1" />
      </div>
      <div className="mt-16 flex gap-4">
        <div className="w-2/5">
          <div className="flex justify-center gap-16">
            {isNotNil(imageUrls) ? (
              <Carousel imageUrls={append(imageUrl, imageUrls)} title={name} />
            ) : (
              <img alt={name} className="w-48" src={imageUrl} />
            )}
          </div>
        </div>
        <div className="w-3/5 space-y-4">
          <Typography style="body2">{description}</Typography>
          <Typography style="body2">MRP: {mrp}</Typography>
          <Typography style="body2" weight="semibold">
            Offer price: {offerPrice}
          </Typography>
          <Typography
            className="text-green-600"
            style="body2"
            weight="semibold"
          >
            {discountPercentage}% off
          </Typography>
          <AddToCart {...{ availableQuantity, slug }} />
        </div>
      </div>
    </div>
  );
};

export default Product;
