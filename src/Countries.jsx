import React, { use, useState } from 'react';
import Country from './Country';
import'./countries.css';

const Countries = ({countriesPromise}) => {
    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);
    
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
// console.log(handleVisitedCountries);
    // console.log(countries);

    const handleVisitedCountries = (country) => {
        console.log('handle visited country', country);
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries);
        
    }
    const handleVisitedFlag = (flag) => {
        // console.log('flag need to be added', flag);
        const newVisitedFlags = [...visitedFlags, flag];
        setVisitedFlags(newVisitedFlags)
    }
    return (
        <div>
            <h3>The all Country here: {countries.length}</h3>
            <p>Total country visited:{visitedCountries.length} </p>
        <h3>Total Flags Visited: {visitedFlags.length} </h3>
        <ol>
            {
                visitedCountries.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
            }
        </ol>
        
        <div className='visited-flag'>
            {
                visitedFlags.map((flag, index) => <img key={index} src={flag}></img>)
            }
        </div>
        <div className='countries'>
            {
            countries.map(country => <Country key={country.cca3.cca3}  country={country} handleVisitedCountries= {handleVisitedCountries} handleVisitedFlag={handleVisitedFlag}  ></Country> )
        }
        </div>
        
        
        </div>
    );
};

export default Countries;