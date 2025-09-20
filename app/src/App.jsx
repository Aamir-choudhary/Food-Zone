import { useEffect, useState } from "react";
import styled from "styled-components";
import Search from "./components/Search";

export const Base_Url = "http://localhost:9000";
const App = () => {
  const [data, setdata] = useState([]);
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState(null);
  const [filterData, setfilterData] = useState(null);
  const [select, setselect] = useState(true);
  useEffect(() => {
    const fatchFoodData = async () => {
      setloading(true);
      try {
        const response = await fetch(Base_Url);
        const json = await response.json();
        setfilterData(json);
        setdata(json);
        setloading(false);
      } catch (error) {
        seterror("Unable to Fatch data");
      }
    };
    fatchFoodData();
  }, []);

  const searchFood = (e) => {
    const searchValue = e.target.value;
    if (searchValue == "") {
      setfilterData(null);
    }
    const filter = data?.filter((food) =>
      food.name.toLowerCase().includes(searchValue.toLowerCase())
    );
    setfilterData(filter);
  };
  const filterFood = (t) => {
    if (t == "all") {
      setfilterData(data);
      setselect("all");
      return;
    }
    const filter = data?.filter((food) =>
      food.type.toLowerCase().includes(t.toLowerCase())
    );
    setfilterData(filter);
    setselect(t);
  };

  if (error) return <div>{error}</div>;
  if (loading) return <div>Loading....</div>;
  const card = [
    {
      name: "All",
      type: "all",
    },
    {
      name: "Breakfast",
      type: "breakfast",
    },
    {
      name: "Lunch",
      type: "lunch",
    },
    {
      name: "Dinner",
      type: "dinner",
    },
  ];
  return (
    <>
      <Container>
        <TopCainter>
          <div className="logo">
            <img src="images\Foody Zone.svg" />
          </div>
          <div className="search">
            <input onChange={searchFood} placeholder="Search Food..." />
          </div>
        </TopCainter>
        <FilterContainer>
          {card.map((food) => (
            <Button
              isSelect={select == food.type}
              key={food.type}
              onClick={() => filterFood(food.type)}
            >
              {food.name}
            </Button>
          ))}
        </FilterContainer>
        <Search data={filterData} />
      </Container>
    </>
  );
};

export default App;
export const Container = styled.div`
  max-width: 100vw;
  margin: 0 auto;
`;
const TopCainter = styled.div`
  display: flex;
  height: 141px;
  justify-content: space-between;
  align-items: center;
  padding: 50px;
  .search input {
    height: 40px;
    width: 285px;
    outline: none;
    border: 1px solid red;
    border-radius: 5px;
    padding-left: 25px;
    background-color: transparent;
    color: white;
    &::placeholder {
      color: white;
    }
  }
  @media (0 < width < 600px) {
    flex-direction: column;
    height: 120px;
    padding: 20px;
    gap: 10px;
  }
`;
const FilterContainer = styled.section`
  display: flex;
  justify-content: center;
  gap: 12px;
  padding-bottom: 40px;
`;
export const Button = styled.button`
  background-color: ${({ isSelect }) => (isSelect ? "#b92121" : "#ff4343")};
  outline: 1px solid ${({ isSelect }) => (isSelect ? "white" : "#ff4343")};
  border-radius: 5px;
  padding: 6px 12px;
  border: none;
  color: white;
  cursor: pointer;
  &:hover {
    background-color: #b92121;
  }
`;
