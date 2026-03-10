import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import FlagButton from "./components/FlagButton/FlagButton";
import Modal from "./components/Modal-dialog/Modal";

function App() {
  const [countries, setCountries] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [countryIndex, setCountryIndex] = useState(0);

  useEffect(() => {
    async function fetchData() {
      setCountries(null);
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/region/europe`
        );
        if (!response.ok) {
          throw new Error(`Error ${response.status}, ${response.statusText}`);
        }
        const data = await response.json();
        if (!ignore) {
          data.sort((a, b) => b.name.common < a.name.common);
          setCountries(data);
        }
      } catch (error) {
        console.log(error.message);
      }
    }

    let ignore = false;
    fetchData();
    return () => {
      ignore = true;
    };
  }, []);

  function handleModal(index) {
    setCountryIndex(index);
    setShowModal(true);
  }

  return (
    <div className="min-h-screen bg-blue_Europe bg-[url(/Flag_of_Europe.png)] bg-no-repeat bg-center">
      <div className="max-w-7xl text-slate-200 pt-4 pb-8 px-4 text-center mx-auto">
        <h1 className="text-5xl mb-2">Liste des pays du continent Européen.</h1>
        <p className="text-slate-400">
          Cliquez sur une carte pour afficher des informations (résultats en
          anglais).
        </p>
      </div>
      {countries && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-4 text-white max-w-fit mx-auto px-8">
          {countries.map((country, index) => (
            <FlagButton
              key={index}
              country={country}
              index={index}
              handleModal={handleModal}
            />
          ))}
          {showModal &&
            createPortal(
              <Modal
                closeModal={() => setShowModal(false)}
                officialName={countries[countryIndex].name.official}
                capital={countries[countryIndex].capital[0]}
                languages={countries[countryIndex].languages}
                area={countries[countryIndex].area}
                population={countries[countryIndex].population}
              />,
              document.body
            )}
        </div>
      )}
    </div>
  );
}

export default App;
