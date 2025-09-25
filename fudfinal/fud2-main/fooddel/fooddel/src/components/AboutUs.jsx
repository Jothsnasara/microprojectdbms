import React from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

const AboutUs = () => {
  return (
    <Box
      sx={{
        background: "linear-gradient(to right, #fff1e6, #ffd9d9)",
        minHeight: "100vh",
        width: "100vw",
        pt: 10,
        pb: 6,
        px: 4,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: { xs: 3, md: 5 },
          borderRadius: 4,
          backgroundColor: "#ffffffee",
          backdropFilter: "blur(6px)",
          width: "100%",
          maxWidth: "1400px",
        }}
      >
        {/* Title */}
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#d32f2f",
            textAlign: "center",
            mb: 2,
            fontSize: { xs: "2rem", md: "2.5rem" },
          }}
        >
          🍔 Welcome to FoodieExpress
        </Typography>

        <Divider sx={{ my: 3, borderColor: "#d32f2f" }} />

        {/* Image + Description */}
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
              alt="Food Delivery"
              loading="lazy"
              style={{
                width: "100%",
                borderRadius: "16px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              paragraph
              sx={{ fontSize: "1.15rem", lineHeight: 1.8 }}
            >
              <strong>FoodieExpress</strong> is your go-to platform for
              delicious meals delivered right to your doorstep. From{" "}
              <em>gourmet dishes to everyday favorites</em>, we make ordering
              food fast, easy, and reliable.
            </Typography>
            <Typography
              variant="body1"
              paragraph
              sx={{ fontSize: "1.15rem", lineHeight: 1.8 }}
            >
              Enjoy a seamless experience with our{" "}
              <strong>intuitive interface</strong> and track your orders in
              real-time. We connect customers, restaurants, and delivery
              partners effortlessly for maximum convenience.
            </Typography>
          </Grid>
        </Grid>

        {/* Vision & Mission */}
        <Typography
          variant="h5"
          sx={{
            mt: 6,
            color: "#1976d2",
            fontWeight: "bold",
            mb: 1,
            textAlign: "center",
          }}
        >
          🌍 Our Vision & Mission
        </Typography>
        <Typography
          sx={{
            textAlign: "center",
            fontSize: "1.15rem",
            maxWidth: "900px",
            mx: "auto",
            lineHeight: 1.8,
            mt: 1,
          }}
        >
          At FoodieExpress, our mission is simple — to make food ordering
          hassle-free and enjoyable for everyone. We envision a world where
          technology brings communities together through food, enabling people
          to experience joy, convenience, and connection with every meal.
        </Typography>

        {/* Highlights */}
        <Typography
          variant="h5"
          sx={{ mt: 6, color: "#d32f2f", fontWeight: "bold", mb: 1 }}
        >
          🍽️ Why Choose FoodieExpress?
        </Typography>
        <ul
          style={{
            fontSize: "1.1rem",
            marginTop: "0.5rem",
            paddingLeft: "1.5rem",
            lineHeight: 1.8,
          }}
        >
          <li>
            🚀 <strong>Fast & Reliable Delivery</strong> - Always on time
          </li>
          <li>
            🍕 <strong>Wide Variety of Restaurants</strong> - Something for
            everyone
          </li>
          <li>
            📱 <strong>Mobile-Friendly Design</strong> - Order anytime, anywhere
          </li>
          <li>
            💳 <strong>Secure Payments</strong> - Your information is safe
          </li>
          <li>
            ⭐ <strong>Easy Tracking</strong> - Know exactly where your order is
          </li>
        </ul>

        {/* Bottom Food Image */}
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
            alt="Delicious Food"
            loading="lazy"
            style={{
              width: "80%",
              maxWidth: "600px",
              borderRadius: "20px",
              boxShadow: "0 8px 28px rgba(0,0,0,0.3)",
            }}
          />
        </Box>

        {/* Founders Section */}
        <Divider sx={{ my: 5, borderColor: "#1976d2" }} />
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            fontWeight: "bold",
            color: "#1976d2",
            mb: 3,
          }}
        >
          👩‍💻 Our Founders
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {[
            {
              name: "Jothsna Sara Kuruvilla",
              role: "CEO",
              about:
                "Jothsna drives the vision and strategy of FoodieExpress. With a passion for leadership, she ensures customer-first innovation and long-term growth.",
            },
            {
              name: "Liya Rose Tomy",
              role: "CTO",
              about:
                "Liya leads the technology team, building scalable and secure systems. She ensures seamless user experiences and oversees product development.",
            },
            {
              name: "Lesna Varghese",
              role: "COO",
              about:
                "Lesna manages daily operations and logistics. She ensures timely deliveries and smooth coordination between restaurants, partners, and customers.",
            },
          ].map((founder, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                elevation={4}
                sx={{
                  borderRadius: 3,
                  backgroundColor: "#fffaf5",
                  textAlign: "center",
                  height: "100%",
                  p: 3,
                }}
              >
                <CardContent>
                  <Typography sx={{ fontWeight: "bold", color: "#d32f2f" }}>
                    {founder.name}
                  </Typography>
                  <Typography
                    sx={{ fontStyle: "italic", color: "#555", mb: 1 }}
                  >
                    {founder.role}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#444",
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                      textAlign: "justify",
                    }}
                  >
                    {founder.about}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Customer Testimonials */}
        <Divider sx={{ my: 5, borderColor: "#d32f2f" }} />
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            fontWeight: "bold",
            color: "#d32f2f",
            mb: 3,
          }}
        >
          💬 What Our Customers Say
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {[
            {
              name: "Arun Kumar",
              feedback:
                "FoodieExpress is a lifesaver! The delivery is always on time and the food is hot and fresh. Highly recommend!",
            },
            {
              name: "Sneha Ramesh",
              feedback:
                "Love the variety of restaurants available. The app is easy to use and payments are super smooth.",
            },
            {
              name: "Rahul Menon",
              feedback:
                "Best food delivery platform! Tracking feature keeps me updated and the service is excellent.",
            },
          ].map((review, idx) => (
            <Grid item xs={12} md={4} key={idx}>
              <Card
                elevation={3}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  backgroundColor: "#fdfdfd",
                  height: "100%",
                }}
              >
                <Typography
                  sx={{ fontWeight: "bold", mb: 1, color: "#1976d2" }}
                >
                  {review.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: "1rem",
                    color: "#444",
                    lineHeight: 1.6,
                    textAlign: "justify",
                  }}
                >
                  "{review.feedback}"
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Our Values */}
        <Divider sx={{ my: 5, borderColor: "#1976d2" }} />
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            fontWeight: "bold",
            color: "#1976d2",
            mb: 3,
          }}
        >
          🌟 Our Core Values
        </Typography>
        <ul
          style={{
            fontSize: "1.1rem",
            lineHeight: 1.8,
            margin: "0 auto",
            maxWidth: "800px",
          }}
        >
          <li>🤝 Customer First – We prioritize customer happiness above all.</li>
          <li>📈 Continuous Innovation – Always improving to serve better.</li>
          <li>🌱 Sustainability – Supporting eco-friendly practices.</li>
          <li>💡 Integrity – Transparency in every interaction.</li>
        </ul>

        {/* Careers */}
        <Divider sx={{ my: 5, borderColor: "#d32f2f" }} />
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            fontWeight: "bold",
            color: "#d32f2f",
            mb: 3,
          }}
        >
          🚀 Join Our Team
        </Typography>
        <Typography
          sx={{
            textAlign: "center",
            fontSize: "1.1rem",
            lineHeight: 1.8,
            maxWidth: "900px",
            mx: "auto",
          }}
        >
          We’re always on the lookout for passionate people to join
          FoodieExpress. Whether you’re a developer, designer, or foodie
          enthusiast, there’s a place for you here.{" "}
          <strong>Grow with us!</strong>
        </Typography>

        {/* Contact CTA */}
        <Box sx={{ mt: 6, textAlign: "center" }}>
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", color: "#1976d2", mb: 1 }}
          >
            📧 Get in Touch
          </Typography>
          <Typography sx={{ fontSize: "1.1rem" }}>
            Have questions? Reach us at{" "}
            <a href="mailto:support@foodieexpress.com">
              support@foodieexpress.com
            </a>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default AboutUs;
