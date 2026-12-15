import BuildingSvg from '../../assets/building.svg';
import shinePng from '../../assets/shine.png';
import styles from './styles.module.css';

const About = () => (
	<div>
		<br /><br /><br />
		<span>About Route</span>
		<br /><br />
		<BuildingSvg width={150} height={150} style={{ color: 'aquamarine' }} color="green" />
		<BuildingSvg width={150} height={150} fill="aquamarine" />
		<br /><br />
		<img className={styles.shineImg} src={shinePng} />
	</div>
);

export default About;