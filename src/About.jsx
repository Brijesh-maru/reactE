import React from "react";
import Header from "./Header";
import Footer from "./Footer";

function About() {
  return (
    <div>
      <Header />
      <div className="about-section">
        <h1 className="heading">
          <span>About Us</span>
        </h1>
        <div className="rte">
          <p>
            Quisque blandit pretium ante, vitae gravida justo suscipit nec. Nunc
            id vulputate sapien, eget venenatis lacus. Aenean arcu lacus,
            vestibulum sed dolor id, lacinia vestibulum urna. Nulla suscipit
            felis at leo mollis viverra. Aliquam erat volutpat. Sed tempus felis
            eu mi euismod sollicitudin. In convallis, mi ut placerat aliquet,
            sapien ligula euismod enim, vitae fermentum nisi urna vel justo.
            Morbi dignissim felis et justo dignissim, quis mollis tortor
            pulvinar. Nunc eget nunc mi.
          </p>
          <p>
            Cras scelerisque semper imperdiet. Ut ullamcorper lorem quis nulla
            iaculis volutpat. Vestibulum ornare id mauris placerat euismod.
            Vestibulum feugiat erat nec libero posuere, ut interdum eros
            egestas. Aenean rhoncus nunc vel faucibus lobortis. Aenean id ex
            lorem. Sed mollis sem libero, ut elementum est sollicitudin in.
            Pellentesque euismod lorem eu mauris cursus, sit amet ornare sapien
            feugiat. Nulla placerat urna est, non luctus sapien laoreet dapibus.
            Curabitur scelerisque arcu neque, in efficitur nisl dignissim
            ornare. Mauris eleifend diam nibh, sed scelerisque leo suscipit et.
            Proin at felis at turpis convallis porttitor. Sed placerat nec diam
            et sagittis. Morbi quis felis nisi. Maecenas finibus metus nec mi
            ornare, eget tempor sapien efficitur. Donec consequat enim metus, in
            iaculis nibh aliquam in.
          </p>
          <p>
            Nam at orci imperdiet ex pulvinar scelerisque vitae non est. Donec
            fermentum dapibus dolor sed euismod. Integer a ligula leo. Praesent
            consequat semper ante, at condimentum lorem rutrum porttitor. Cras
            iaculis hendrerit dui, a porttitor dui sollicitudin nec. Proin porta
            venenatis lorem eget vestibulum. Sed vestibulum ornare nisl ut
            ornare. Nulla ac auctor dolor, quis rutrum tellus.
          </p>
          <p>
            Vestibulum imperdiet quam sit amet scelerisque laoreet. Phasellus
            vestibulum enim commodo sapien suscipit lobortis. Vestibulum aliquet
            turpis vitae suscipit cursus. Pellentesque sem dui, lobortis id
            sapien vel, efficitur rhoncus erat. Morbi facilisis, sapien vel
            commodo viverra, dolor est molestie metus, nec hendrerit velit lorem
            ac diam. Duis ultrices, diam ut auctor efficitur, lorem lorem
            venenatis diam, vitae consectetur ligula velit ut velit. Fusce eget
            pulvinar leo. Nullam aliquam consectetur augue, at sollicitudin ex
            auctor sit amet. Donec ut sem nec orci facilisis tristique.
            Suspendisse molestie odio ut est laoreet, sed mattis orci laoreet.
            Pellentesque vitae molestie augue. Aliquam erat volutpat. Vivamus
            fermentum pharetra nulla, id consectetur purus feugiat quis. Sed eu
            rutrum erat, id mollis quam. Praesent vel sodales diam. Aliquam
            tristique justo sed leo dictum, vitae malesuada nisi placerat.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default About;
