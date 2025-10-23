import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/Header.css'
import PlaceIcon from '@mui/icons-material/Place';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';


const HeroSection = () => {
  return (
    <>
     <section className='herosection'>
        <div className="container">
            <div className="row">
                <div className="col-7 ">
                    <div className="herodetails mt-5">
                       <h1>Hi, I'm Abhishek Singh</h1>
                       <p>I'm a full stack developer (React.js & Node.js) with a focus on creating (and occasionally designing) exceptional digital experiences that are fast, accessible, visually appealing, and responsive. Even though I have been creating web applications for over 5 years, I still love it as if it was something new.</p>
                       <div className="mt-5">
                            <p> <span> <PlaceIcon/></span>  Mumbai, India</p>
                            <p><span> <EventAvailableIcon/></span> Available for new projects</p>
                       </div>
                       <div className="hero-icon mt-4">
                         <GitHubIcon/>
                         <TwitterIcon className='icon'/>
                         <LinkedInIcon className='icon'/>
                       </div>
                    </div>
                </div>
                <div className="col-5">
                   <div className="herosectionimg text-center">
                      <figure>
                         <div className="img-div">
                             <img src="generated-image.png" alt="" className='img-fluid'/>
                         </div>
                      </figure>
                   </div>
                </div>
            </div>
        </div>
     </section>
    
    </>
  )
}

export default HeroSection
