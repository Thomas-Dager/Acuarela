Set objShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
strDir = fso.GetParentFolderName(WScript.ScriptFullName)
objShell.CurrentDirectory = strDir

If Not fso.FileExists(strDir & "\.env.local") And fso.FileExists(strDir & "\.env.example") Then
  fso.CopyFile strDir & "\.env.example", strDir & "\.env.local", True
End If

' Verificar si ya está corriendo en puerto 3000
Set execCheck = objShell.Exec("cmd /c netstat -ano | findstr "":3000 "" | findstr ""LISTENING""")
Do While execCheck.Status = 0
  WScript.Sleep 50
Loop

If execCheck.ExitCode = 0 Then
  objShell.Run "http://localhost:3000", 1, False
Else
  If fso.FileExists(strDir & "\.next\BUILD_ID") Then
    objShell.Run "cmd /c npm.cmd run start", 0, False
  Else
    objShell.Run "cmd /c npm.cmd run dev", 0, False
  End If
  WScript.Sleep 2000
  objShell.Run "http://localhost:3000", 1, False
End If
