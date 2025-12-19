import { Link } from 'react-router-dom'
import styles from './HomePage.module.css'

function HomePage() {
    return (
        <div className={styles.homePage}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={`container ${styles.heroContainer}`}>
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>Little Lemon</h1>
                        <h2 className={styles.heroSubtitle}>Chicago</h2>
                        <p className={styles.heroDescription}>
                            We are a family-owned Mediterranean restaurant, focused on traditional
                            recipes served with a modern twist.
                        </p>
                        <Link to="/booking" className={styles.heroBtn}>
                            Reserve a Table
                        </Link>
                    </div>
                    <div className={styles.heroImageContainer}>
                        <img
                            src="/hero-image.jpg"
                            alt="Little Lemon restaurant ambiance"
                            className={styles.heroImage}
                        />
                    </div>
                </div>
            </section>

            {/* Specials Section */}
            <section id="menu" className={styles.specials}>
                <div className="container">
                    <div className={styles.specialsHeader}>
                        <h2>This Week's Specials!</h2>
                        <Link to="/booking" className={styles.menuBtn}>
                            Reserve Now
                        </Link>
                    </div>

                    <div className={styles.specialsGrid}>
                        <article className={styles.specialCard}>
                            <img src="/greek-salad.jpg" alt="Greek Salad" className={styles.specialImage} />
                            <div className={styles.specialContent}>
                                <div className={styles.specialHeader}>
                                    <h3>Greek Salad</h3>
                                    <span className={styles.price}>$12.99</span>
                                </div>
                                <p className={styles.specialDescription}>
                                    The famous Greek salad of crispy lettuce, peppers, olives, and
                                    our Chicago-style feta cheese, garnished with crunchy garlic and rosemary croutons.
                                </p>
                                <a href="/order" className={styles.orderLink}>
                                    Order a delivery 🚴
                                </a>
                            </div>
                        </article>

                        <article className={styles.specialCard}>
                            <img src="/bruschetta.jpg" alt="Bruschetta" className={styles.specialImage} />
                            <div className={styles.specialContent}>
                                <div className={styles.specialHeader}>
                                    <h3>Bruschetta</h3>
                                    <span className={styles.price}>$7.99</span>
                                </div>
                                <p className={styles.specialDescription}>
                                    Our Bruschetta is made from grilled bread that has been smeared with
                                    garlic and seasoned with salt and olive oil.
                                </p>
                                <a href="/order" className={styles.orderLink}>
                                    Order a delivery 🚴
                                </a>
                            </div>
                        </article>

                        <article className={styles.specialCard}>
                            <img src="/lemon-dessert.jpg" alt="Lemon Dessert" className={styles.specialImage} />
                            <div className={styles.specialContent}>
                                <div className={styles.specialHeader}>
                                    <h3>Lemon Dessert</h3>
                                    <span className={styles.price}>$5.99</span>
                                </div>
                                <p className={styles.specialDescription}>
                                    This comes straight from grandma's recipe book, every last ingredient has been
                                    sourced and is as authentic as can be imagined.
                                </p>
                                <a href="/order" className={styles.orderLink}>
                                    Order a delivery 🚴
                                </a>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className={styles.testimonials}>
                <div className="container">
                    <h2 className="text-center mb-xl">What Our Customers Say</h2>

                    <div className={styles.testimonialsGrid}>
                        <article className={styles.testimonialCard}>
                            <div className={styles.rating}>⭐⭐⭐⭐⭐</div>
                            <div className={styles.customerInfo}>
                                <img src="/customer1.jpg" alt="Sarah M." className={styles.customerPhoto} />
                                <h4>Sarah M.</h4>
                            </div>
                            <p className={styles.testimonialText}>
                                "Absolutely delicious! The Greek salad was fresh and flavorful.
                                Best Mediterranean food in Chicago!"
                            </p>
                        </article>

                        <article className={styles.testimonialCard}>
                            <div className={styles.rating}>⭐⭐⭐⭐⭐</div>
                            <div className={styles.customerInfo}>
                                <img src="/customer2.jpg" alt="John D." className={styles.customerPhoto} />
                                <h4>John D.</h4>
                            </div>
                            <p className={styles.testimonialText}>
                                "The atmosphere is wonderful and the staff is incredibly friendly.
                                Our go-to spot for family dinners!"
                            </p>
                        </article>

                        <article className={styles.testimonialCard}>
                            <div className={styles.rating}>⭐⭐⭐⭐⭐</div>
                            <div className={styles.customerInfo}>
                                <img src="/customer3.jpg" alt="Emily R." className={styles.customerPhoto} />
                                <h4>Emily R.</h4>
                            </div>
                            <p className={styles.testimonialText}>
                                "The lemon dessert is to die for! Traditional recipes with a modern twist -
                                exactly what they promise."
                            </p>
                        </article>

                        <article className={styles.testimonialCard}>
                            <div className={styles.rating}>⭐⭐⭐⭐⭐</div>
                            <div className={styles.customerInfo}>
                                <img src="/customer4.jpg" alt="Michael T." className={styles.customerPhoto} />
                                <h4>Michael T.</h4>
                            </div>
                            <p className={styles.testimonialText}>
                                "Exceptional service and even better food. The bruschetta is a must-try.
                                Highly recommend!"
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className={styles.about}>
                <div className={`container ${styles.aboutContainer}`}>
                    <div className={styles.aboutContent}>
                        <h2>Little Lemon</h2>
                        <h3>Chicago</h3>
                        <p>
                            Little Lemon is a charming neighborhood bistro that serves simple food and classic cocktails
                            in a lively but casual environment. The restaurant features a locally-sourced menu with daily
                            specials.
                        </p>
                        <p>
                            Our story began with two Italian brothers who moved to the United States with dreams of
                            sharing their grandmother's recipes, passed down through generations. Today, we continue
                            that tradition, bringing the warmth of Mediterranean hospitality to Chicago.
                        </p>
                    </div>
                    <div className={styles.aboutImages}>
                        <img src="/about1.jpg" alt="Chef preparing food" className={styles.aboutImage1} />
                        <img src="/about2.jpg" alt="Restaurant interior" className={styles.aboutImage2} />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default HomePage
