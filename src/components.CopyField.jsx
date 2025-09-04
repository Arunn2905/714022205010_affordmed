import { IconButton, InputAdornment, TextField } from '@mui/material'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { useState } from 'react'

export default function CopyField({ label, value }){
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try{
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(()=>setCopied(false), 1200)
    }catch{}
  }
  return (
    <TextField
      fullWidth label={label} value={value} InputProps={{
        readOnly: true,
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={copy} edge="end" aria-label="copy">
              <ContentCopyIcon />
            </IconButton>
          </InputAdornment>
        )
      }} helperText={copied ? 'Copied!' : ' '}
    />
  )
}