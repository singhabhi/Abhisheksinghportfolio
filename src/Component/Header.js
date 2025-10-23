import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/Header.css'




const Header = () => {
  return (
    <>
      <section>
       <nav class="navbar navbar-expand-lg navbar-light bg-light navpading header-nav">
                <div class="container">
                    <div className="col-6">
                        <a class="navbar-brand" to="/">Abhishek Singh</a>
                    </div>
                    <div className="col-6 text-end">
                           <div class="collapse navbar-collapse m-m-lg-auto fontsize" id="navbarNav">
                                <ul class="navbar-nav  ms-auto">
                                    <li class="nav-item">
                                    <a class="nav-link " aria-current="page" to="/">About</a>
                                    </li>
                                    <li class="nav-item">
                                    <a class="nav-link" to="/about">Education</a>
                                    </li>
                                    <li class="nav-item">
                                    <a class="nav-link" to="/product">Skills</a>
                                    </li>
                                    <li class="nav-item">
                                    <a class="nav-link" to="/contact">Experience</a>
                                    </li>
                                    <li class="nav-item">
                                      <a class="nav-link" to="/contact">Work</a>
                                    </li>
                                     <li class="nav-item">
                                       <a class="nav-link" to="/contact">Contact</a>
                                    </li>
                                   
                                    <li class="nav-item">
                                       <button type="button" class="btn btn-dark">Download CV</button>
                                    </li>
                                </ul>
                          </div>
                    </div>
                </div>
            </nav>
      </section>
    </>
  )
}

export default Header
