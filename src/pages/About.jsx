import React from "react";

export default function About() {
  return (
    <>
      <div className="about-page">
        <div className="about" style={{ marginTop: 'var(--spacing-6xl)' }} >
          <h1>About This Website</h1>
          <p>Best place prove your skills and enjoy.</p>
        </div>

        <div className="about">
          <div class="feature-card">
                <div class="feature-icon">
                  {/* <img draggable="false" role="img" class="emoji" alt="⭐" src="https://s.w.org/images/core/emoji/17.0.2/svg/2b50.svg" /> */}
                </div>
                <h3 class="feature-title">Player-Centric Approach</h3>
                <p class="feature-description">Our 24/7 customer support ensures your issues are resolved promptly.</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">
                {/* <img draggable="false" role="img" class="emoji" alt="🎯" src="https://s.w.org/images/core/emoji/17.0.2/svg/1f3af.svg" /> */}
                </div>
              <h3 class="feature-title">Fair &amp; Transparent Gaming</h3>
              <p class="feature-description">All games follow strict fairness protocols and guidelines.</p>
          </div>
        </div>

        <div className="about">
          <div class="elementor-element elementor-element-52b3d5a e-con-full e-flex e-con e-child" data-id="52b3d5a" data-element_type="container" data-e-type="container" data-settings="{&quot;background_background&quot;:&quot;classic&quot;}">
          <div class="elementor-element elementor-element-0c787d0 elementor-widget elementor-widget-heading" data-id="0c787d0" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">
            <h3 class="elementor-heading-title elementor-size-default">Our Mission</h3>
          </div>
          <div class="elementor-element elementor-element-df1b606 elementor-widget elementor-widget-text-editor" data-id="df1b606" data-element_type="widget" data-e-type="widget" data-widget_type="text-editor.default">
              <p><span style={{"font-weight": 400}}>To provide a reliable, secure, and exciting gaming environment where every player feels valued, informed, and empowered to enjoy their favorite games responsibly.</span></p>
            </div>
          </div>

          <div class="elementor-element elementor-element-d374a36 e-con-full e-flex e-con e-child" data-id="d374a36" data-element_type="container" data-e-type="container" data-settings="{&quot;background_background&quot;:&quot;classic&quot;}">
				<div class="elementor-element elementor-element-d006cb7 elementor-widget elementor-widget-heading" data-id="d006cb7" data-element_type="widget" data-e-type="widget" data-widget_type="heading.default">
					<h3 class="elementor-heading-title elementor-size-default">Our Vision</h3>				
        </div>
				  <div class="elementor-element elementor-element-8159f90 elementor-widget elementor-widget-text-editor" data-id="8159f90" data-element_type="widget" data-e-type="widget" data-widget_type="text-editor.default">
						<p>
              <span style={{"font-weight": "400"}}>To become the most trusted online gaming brand in India, known for innovation, fairness, and customer satisfaction since 2010.</span>
            </p>							
          </div>
				</div>
        </div>
      </div>
    </>
  );
}