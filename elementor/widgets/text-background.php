<?php

use Elementor\Widget_Base;
use Elementor\Controls_Manager;
use \Elementor\Group_Control_Typography;
use Elementor\Utils;

if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly


class Cryptlight_Elementor_Text_Background extends Widget_Base {

	
	public function get_name() {
		return 'cryptlight_elementor_text-background';
	}

	
	public function get_title() {
		return esc_html__( 'Text Background', 'cryptlight' );
	}

	
	public function get_icon() {
		return 'eicon-text-area';
	}

	
	public function get_categories() {
		return [ 'cryptlight' ];
	}

	public function get_script_depends() {
		return [ '' ];
	}
	
	// Add Your Controll In This Function
	protected function register_controls() {

		$this->start_controls_section(
			'section_content',
			[
				'label' => esc_html__( 'Content', 'cryptlight' ),
			]
		);	
			
			// Add Class control
			$this->add_control(
				'text',
				[
					'label' => esc_html__( 'Text', 'cryptlight' ),
					'type' => Controls_Manager::TEXT,
					'default' => esc_html__( 'Jayon', 'cryptlight' ),
				]
			);

			$this->add_group_control(
				Group_Control_Typography::get_type(),
				[
					'name'     => 'text_typography',
					'selector' => '{{WRAPPER}} .ova-text-background',
				]
			);

			$this->add_control(
				'text_color',
				[
					'label'     => esc_html__( 'Color', 'cryptlight' ),
					'type'      => Controls_Manager::COLOR,
					'selectors' => [
						'{{WRAPPER}} .ova-text-background' => 'color : {{VALUE}}; -webkit-text-fill-color : {{VALUE}} ',
					],
				]
			);

			$this->add_control(
				'text_stroke_color',
				[
					'label'     => esc_html__( 'Stroke Color', 'cryptlight' ),
					'type'      => Controls_Manager::COLOR,
					'selectors' => [
						'{{WRAPPER}} .ova-text-background' => '-webkit-text-stroke-color : {{VALUE}} ',
					],
				]
			);

		$this->end_controls_section();

		
	}

	// Render Template Here
	protected function render() {

		$settings = $this->get_settings();

		$text     = $settings['text'];

		 ?>
           
		  	<?php if ( ! empty ( $text ) ): ?>
				<div class="ova-text-background">
					<?php echo esc_html( $text ); ?>
				</div>
			<?php endif; ?>

		<?php
	}

	
}
$widgets_manager->register( new Cryptlight_Elementor_Text_Background() );