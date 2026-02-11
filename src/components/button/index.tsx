import styles from "./styles.module.css"
/*
React.ComponentProps - Pega as tipagem do proprio React components Props
<"button"> - e o componente que vai ter tipagem definido
& - inform incluir (e) tambem a tipagem name dentro {}
*/
type Props = React.ComponentProps<"button"> &{
  name: string 
}

export function Button({ name, ...rest }: Props){
  return (
    <button className={styles.container} {...rest}>
      <span>{name}</span>
    </button>
  )
}