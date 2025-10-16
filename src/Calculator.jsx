import {useState} from "react";
import {evaluate} from "mathjs";

export const Calculator = () => {

	const btnValues = [
		["C", "+-", "%", "/"],
		[7, 8, 9, "*"],
		[4, 5, 6, "-"],
		[1, 2, 3, "+"],
		[0, ".", "="],
	];

	const [expression, setExpression] = useState('')



	return (
		<div className={'container mt-3'}>
			<div style={{width: '600px'}} className={'card mx-auto'}>
				<div className={'card-body px-5'}>
					<div className={''}>
						<div className={'row'}>
							<p className={' fs-2 bg-light'}>{expression}</p>
						</div>
					</div>
					<div className={''}>
						{btnValues.map((row, i) => (
							<div key={i} className="row gap-2 mb-2">
								{row.map((btn, j) => (
									<button key={j}
											className="btn btn-primary col py-3"
											onClick={() => {
												console.log(btn);
												if(btn === 'C') {
													setExpression('');
												}
												else if(btn === '+-') {
													setExpression("-" + expression);
												}
												else if(btn === '=') {
													setExpression(evaluate(expression).toString())
												}
												else setExpression(expression + btn);
												console.log(expression)
											}}>
										{btn}
									</button>
								))}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}