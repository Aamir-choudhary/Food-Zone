/* eslint-disable react/prop-types */
import styled from "styled-components";
import { Base_Url, Button } from "../App";

// eslint-disable-next-line react/prop-types
function Search({ data }) {
  //   console.log("👉 data inside Search:", data, Array.isArray(data));

  return (
    <FoodCardContainer>
      <FoodCards>
        {data?.map(({ name, image, text, price }) => (
          <FoodCard key={name}>
            <div className="img">
              <img src={Base_Url + image} alt="mage" />
            </div>
            <div className="food_info">
              <div className="info">
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
              <Button>${price}.00</Button>
            </div>
          </FoodCard>
        ))}
      </FoodCards>
    </FoodCardContainer>
  );
}

export default Search;
const FoodCardContainer = styled.section`
  min-height: calc(100vh - 208px);
  background-image: url("/images/bg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  @media (max-width: 767px) {
    padding: 10px 15px;
  }

  @media (min-width: 768px) and (max-width: 1023px) {
    padding: 10px 20px;
  }

  @media (min-width: 1024px) {
    padding: 15px 30px;
  }
`;
const FoodCards = styled.div`
  display: flex;
  flex-wrap: wrap;
  row-gap: 32px;
  column-gap: 20px;
  justify-content: center;
  align-items: center;
  padding-top: 70px;

  @media (0 < width < 600px) {
    row-gap: 25px;
    column-gap: 13px;
  }
`;
const FoodCard = styled.div`
  display: flex;
  box-sizing: border-box;
  width: 340px;
  padding: 15px;
  border-radius: 20px;
  background: rgba(71, 70, 70, 0.2);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-0.5rem);
    /* transform: scale(1.03);   */
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
  }

  .food_info {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: end;
    Button {
      font-size: 12px;
    }
  }
  .info {
    h3 {
      margin-top: 8px;
      font-size: 16px;
      font-weight: 500;
    }
    p {
      font-size: 12px;
      margin-top: 6px;
      font-weight: 100;
    }
  }
  .img img {
    @media (max-width: 767px) {
      height: 130px;
      width: 130px;
    }

    @media (min-width: 768px) and (max-width: 1023px) {
      height: 145px;
      width: 145px;
    }

    @media (min-width: 1024px) {
      height: 152px;
      width: 152px;
    }
  }
`;
