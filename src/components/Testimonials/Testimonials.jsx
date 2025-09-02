import React from 'react'
import styles from './Testimonials.module.css'

function Testimonials() {
  return (
    <div className= {styles.testi_con}>
        <h3 className= {styles.testi_title}>Testimonials</h3>
        <div className= {styles.testi_list}>
            <div className= {styles.testi_items}>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat mollitia hic incidunt omnis, nesciunt corporis minima earum vitae impedit cupiditate eius possimus exercitationem, esse reprehenderit officia commodi ad sunt! Aperiam!
                </p>
                <img src="https://plus.unsplash.com/premium_photo-1689977968861-9c91dbb16049?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWFufGVufDB8fDB8fHww" alt="" />
                <h4>John Doe</h4>
                <p className= {styles.bio}>Web Developer</p>
            </div>
            <div className= {styles.testi_items}>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat mollitia hic incidunt omnis, nesciunt corporis minima earum vitae impedit cupiditate eius possimus exercitationem, esse reprehenderit officia commodi ad sunt! Aperiam!
                </p>
                <img src="https://images.unsplash.com/photo-1615109398623-88346a601842?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFufGVufDB8fDB8fHww" alt="" />
                <h4>Jane Doe</h4>
                <p className= {styles.bio}>Web Developer</p>
            </div>
            <div className= {styles.testi_items}>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat mollitia hic incidunt omnis, nesciunt corporis minima earum vitae impedit cupiditate eius possimus exercitationem, esse reprehenderit officia commodi ad sunt! Aperiam!
                </p>
                <img src="https://images.unsplash.com/photo-1508341591423-4347099e1f19?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFufGVufDB8fDB8fHww" alt="" />
                <h4>Joe Doe</h4>
                <p className= {styles.bio}>Web Developer</p>
            </div>
        </div>
    </div>
  )
}

export default Testimonials