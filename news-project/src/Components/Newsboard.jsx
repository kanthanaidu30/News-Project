import { useEffect, useState } from "react"
import Newsitem from "./Newsitem";
 

 

function Newsboard({category}){
  const [articles,setArticles]=useState([]);


  async function getNews(){
        let res=await fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=5669300a755a4e719d875fd6dc2ed4e4`);
        let obj=await res.json();
         setArticles(obj.articles);

    }
  useEffect(()=>{
    getNews();

    },[category]);
     
  return (
    <div> 
        <h2 className="text-center">Latest<span className="badge bg-danger"> News</span></h2>
        {articles.map((news,index)=>{
            return <Newsitem key={index} title={news.title} description={news.description} src={news.urlToImage} url={news.url}/>
        })}
    </div>
  )
}

export default Newsboard