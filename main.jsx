import React from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ArrowDown, FileText, Github, Linkedin, MapPin, CodeXml, Database, ChartColumn, Terminal, ShieldCheck, Mail } from 'lucide-react'
import './style.css'

const email = 'chaitanyaprakashpandiri@gmail.com'
const links = [
  ['GitHub', 'https://github.com/chaiytuuu', Github],
  ['LinkedIn', 'https://www.linkedin.com/in/chaitanya-prakash-2644311b7/', Linkedin]
]

function Socials() {
  return <div className="social">{links.map(([name,url,Icon]) =>
    <a key={name} href={url} aria-label={name}><Icon size={21}/></a>)}</div>
}

function Portfolio() {
  return <>
    <header>
      <a href="#home" className="logo">CP<span>.</span></a>
      <nav><a href="#home">Home</a><a href="#project">Project</a><a href="#experience">Experience</a></nav>
      <a className="button dark" href="#contact">Get in touch <ArrowUpRight size={18}/></a>
    </header>
    <main>
      <section className="hero" id="home">
        <div>
          <small><i/> DYSL-SM, DRDO</small>
          <h1>Chaitanya<br/><span>Prakash</span></h1>
          <b className="print">Pandiri Chaitanya Prakash · Hyderabad · {email}</b>
          <h2>Project Engineer · Artificial Intelligence</h2>
          <p>I'm building a small language model (SLM) with DYSL-SM at DRDO. I also develop software in Python and Java and analyze data with SQL and Power BI.</p>
          <div className="actions">
            <a className="button orange" href="#project">View project <ArrowDown size={18}/></a>
            <button className="button" onClick={()=>window.print()}><FileText size={18}/> Save résumé</button>
          </div>
          <Socials/>
        </div>
        <figure>
          <div className="portrait"><img src="/portrait.jpg" alt="Chaitanya Prakash Pandiri"/></div>
          <strong><CodeXml size={44}/></strong>
          <figcaption><MapPin size={17}/> Hyderabad, India</figcaption>
        </figure>
      </section>
      <aside aria-label="Skills">
        <div className="ai"><small>AI skills</small>Small language model development · Natural language processing (NLP)</div>
        {[['Java',CodeXml],['Python',Terminal],['SQL',Database],['Power BI',ChartColumn]].map(([name,Icon])=>
        <b key={name}><Icon/>{name}</b>)}</aside>
      <section id="project">
        <small>Academic project</small>
        <article>
          <ShieldCheck size={64}/>
          <div><h2>Secure data sharing for IoT devices</h2>
          <p>How can small devices share encrypted data without doing all the processing themselves? My project explored blockchain and proxy re-encryption. An edge server handles the heavy computation so authorized users can access cloud data while IoT devices conserve resources.</p>
          <a href={'mailto:'+email+'?subject=IoT%20project'}>Ask about this project <ArrowUpRight size={18}/></a></div>
        </article>
      </section>
      <section id="experience">
        <small>Experience &amp; certifications</small>
        {[
          ['Project Engineer','DYSL-SM, DRDO · Small language model development','Present'],
          ['Slash Mark','Internship','6 months'],
          ['Palo Alto Networks','Internship','2 months'],
          ['Certifications','Java Training (Spoken Tutorial), IBM Cloud Essentials, Power BI','']
        ].map(([name,info,time])=><div className="row" key={name}><b>{name}</b><div>{info}</div><time>{time}</time></div>)}
      </section>
      <section id="education">
        <small>Education</small>
        {[
          ['MBA, Data Science and Analytics','Yenepoya University, Mangalore, Karnataka','2026 – Apr 2028','In progress'],
          ['M.Tech, Computer Science and Engineering','Anurag University, Hyderabad, Telangana','2025 – Apr 2027','In progress'],
          ['B.Tech, Computer Science and Engineering','Annamacharya Institute of Technology and Sciences, Tirupati, Andhra Pradesh','2020 – 2024','GPA 7.33/10'],
          ['Intermediate, MPC','Bhashyam IIT-JEE Junior College, Guntur, Andhra Pradesh','2018 – 2020','GPA 7.90/10'],
          ['Secondary education','Bhashyam E.M. High School, Rayavaram, Andhra Pradesh','2017 – 2018','GPA 9.7/10']
        ].map(([degree,school,years,result])=>(
          <div className="row" key={degree}>
            <b>{degree}</b>
            <div>{school}</div>
            <div>{years}<br/><b>{result}</b></div>
          </div>
        ))}
      </section>
    </main>
    <footer id="contact"><small>Get in touch</small>
      <h2>Let's work together<span>.</span></h2>
      <a href={'mailto:'+email}><Mail size={20}/>{email}</a>
      <Socials/>
    </footer>
  </>
}

createRoot(document.getElementById('root')).render(<Portfolio/>)
