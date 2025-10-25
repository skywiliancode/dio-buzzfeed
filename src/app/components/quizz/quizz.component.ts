import { Component, OnInit } from '@angular/core';
import quizz_questions from '../../assets/data/quizz_questions.json'


@Component({
  selector: 'app-quizz',
  standalone: true,
  imports: [],
  templateUrl: './quizz.component.html',
  styleUrl: './quizz.component.scss'
})
export class QuizzComponent implements OnInit{

  title: string = ''

  questions: any
  questionSelected: any

  questionIndex: number = 0
  questionMaxIndex: number = 0

  answers: string[] = []
  answerSelected: string = ''

  finished: boolean = false


  ngOnInit(): void {

    if(quizz_questions){
      this.finished = false
      this.title = quizz_questions.title

      this.questions = quizz_questions.questions
      this.questionSelected = this.questions[this.questionIndex]

      this.questionIndex = 0
      this.questionMaxIndex = this.questions.length
    }
  }

  playerChoose(value: string){
    this.answers.push(value)
    this.nextStep()
  }

  async nextStep(){

    this.questionIndex += 1

    if(this.questionMaxIndex > this.questionIndex){
      this.questionSelected = this.questions[this.questionIndex]
    }else{
      const result: string = await this.checkResult(this.answers)
      this.answerSelected = quizz_questions.results[result as keyof typeof quizz_questions.results]
      this.finished = true
    }
  }

  async checkResult(answers: string[]){

    let quantidadeRespostaA = 0
    let quantidadeRespostaB = 0
    let result: string = ''

    answers.forEach((answer)=>{
      if(answer === 'A'){
        quantidadeRespostaA++
      }else{
        quantidadeRespostaB++
      }
    })

    return quantidadeRespostaA > quantidadeRespostaB ? 'A':'B'
  }
}
